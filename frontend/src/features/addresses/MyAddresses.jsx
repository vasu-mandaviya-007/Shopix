import React, { useState, useEffect } from 'react'
import { useOutletContext, useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { MdDelete, MdLocationOn } from "react-icons/md";
import { FaArrowLeft, FaPen } from 'react-icons/fa6';
import { FaPlus, FaHome, FaBriefcase } from 'react-icons/fa';
import { ImSpinner3 } from 'react-icons/im';
import Swal from 'sweetalert2';
import { toast } from "react-toastify";

import { useAddresses, EMPTY_ADDRESS_FORM, validateAddressForm } from '../../hooks/useAddresses';
import { useIsDesktop } from '../../hooks/useIsDesktop';
import AddressForm from './components/AddressForm';
import { AddressesSkeleton } from '../../components/skeleton/ProfileDashboadSkeletons';
import { HiChevronLeft } from 'react-icons/hi';



const MyAddresses = () => {

    const {
        addresses, isLoading,
        addAddress, updateAddress, deleteAddress,
        isAdding, isEditing, deletingId,
    } = useAddresses();

    const isDesktop = useIsDesktop();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();

    const { setBackOverride } = useOutletContext() || {};

    const formMode = searchParams.get('form')
    const editingId = formMode === 'edit' ? searchParams.get('id') : null
    const showForm = formMode === 'add' || formMode === 'edit'

    const [formData, setFormData] = useState(EMPTY_ADDRESS_FORM)

    useEffect(() => {
        if (formMode === 'edit' && editingId) {
            const addr = addresses.find(a => a.uid === editingId)
            if (addr) {
                setFormData({
                    addressType: addr.addressType, full_name: addr.full_name, phone: addr.phone,
                    alternative_phone: addr.alternative_phone, address_line: addr.address_line,
                    state: addr.state, city: addr.city, pincode: addr.pincode, landmark: addr.landmark
                })
            }
        } else if (formMode === 'add') {
            setFormData(EMPTY_ADDRESS_FORM)
        }
    }, [formMode, editingId, addresses])

    const closeForm = () => {
        if (location.key !== 'default') {
            navigate(-1)
        } else {
            setSearchParams({}, { replace: true })
        }
    }

    useEffect(() => {
        if (!setBackOverride) return
        if (showForm && addresses.length > 0) {
            setBackOverride(() => closeForm)
        } else {
            setBackOverride(null)
        }
        return () => setBackOverride(null)
    }, [showForm, addresses.length])

    const handleOpenAddForm = () => {
        setFormData(EMPTY_ADDRESS_FORM)
        setSearchParams({ form: 'add' })
    }

    const handleOpenEditForm = (addr) => {
        setFormData({
            addressType: addr.addressType, full_name: addr.full_name, phone: addr.phone,
            alternative_phone: addr.alternative_phone, address_line: addr.address_line,
            state: addr.state, city: addr.city, pincode: addr.pincode, landmark: addr.landmark
        })
        setSearchParams({ form: 'edit', id: addr.uid })
    }

    const handleSubmit = async () => {
        const validationError = validateAddressForm(formData)
        if (validationError) {
            toast.error(validationError)
            return
        }
        try {
            if (editingId) {
                const response = await updateAddress(editingId, formData)
                if (response.data.success) closeForm()
            } else {
                const response = await addAddress(formData)
                if (response.data.success) closeForm()
            }
        } catch (e) {
            // toasts are already handled inside useAddresses
        }
    }

    const handleDeleteAddress = async (addr) => {
        const result = await Swal.fire({
            title: 'Delete Address?',
            text: "This action cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#e5e7eb',
            customClass: {
                cancelButton: '!text-gray-700 !rounded-xl',
                popup: '!rounded-2xl',
                confirmButton: '!rounded-xl',
            }
        })
        if (!result.isConfirmed) return
        try {
            await deleteAddress(addr.uid)
        } catch (e) {
            // toast already handled inside useAddresses
        }
    }

    const headerTitle = !showForm ? "My Addresses" : editingId ? "Edit Address" : "Add New Address";

    const handleBack = () => showForm ? closeForm() : navigate("/profile");

    const AddNewButton = ({ className = "" }) => (
        <button
            onClick={handleOpenAddForm}
            className={`cursor-pointer flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors shrink-0 ${className}`}
        >
            <FaPlus className="text-mobile-1" />
            Add New
        </button>
    );

    return (

        <div className="bg-white rounded-lg">


            <div className={`flex items-center justify-between gap-2 border-b border-gray-100 ${isDesktop ? "px-6 py-5" : "sticky top-0 z-10 bg-white px-3 py-3"}`} >

                <div
                    key={!showForm ? "list" : editingId ? "edit" : "add"}
                    className="flex items-center gap-2 min-w-0"
                >
                    {(!isDesktop || (showForm && addresses.length > 0)) && (
                        <button
                            onClick={handleBack}
                            aria-label="Back"
                            className={`cursor-pointer flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500 transition-colors shrink-0 ${isDesktop ? "w-8 h-8" : "h-9 w-9 rounded-full active:bg-gray-100"
                                }`}
                        >
                            {isDesktop ? <FaArrowLeft className="text-sm" /> : <HiChevronLeft size={22} />}
                        </button>
                    )}

                    <div className="min-w-0">
                        <h2 className={`font-bold text-gray-900 truncate ${isDesktop ? "text-sm sm:text-base" : "text-sm"}`}>
                            {headerTitle}
                        </h2>
                        {isDesktop && !showForm && !isLoading && (
                            <p className="text-xs text-gray-400 mt-0.5">
                                {addresses.length} saved address{addresses.length !== 1 ? "es" : ""}
                            </p>
                        )}
                    </div>
                </div>

                {!showForm && <AddNewButton />}

            </div>


            {isLoading ? (
                <div className='p-4 sm:p-6'>
                    <AddressesSkeleton count={2} />
                </div>
            ) : (
                <div className="p-4 sm:p-6">

                    <div key={showForm ? "form" : "list"} className={showForm ? "animate-fade-in" : ""} >

                        {!showForm ? (

                            addresses.length === 0 ? (

                                <div className='animate-fade-in flex flex-col items-center justify-center py-16 text-center'>
                                    <div className='w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4'>
                                        <MdLocationOn className='text-2xl text-gray-300' />
                                    </div>
                                    <h3 className='font-semibold text-gray-700 text-sm mb-1'>No addresses saved</h3>
                                    <p className='text-xs text-gray-400 mb-5'>Add a delivery address to get started</p>
                                    <button
                                        onClick={handleOpenAddForm}
                                        className='flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors'
                                    >
                                        <FaPlus className='text-mobile-1' /> Add Address
                                    </button>
                                </div>

                            ) : (

                                <>
                                
                                    <h3 className='text-gray-600 font-semibold mb-2 text-sm lg:hidden' >Saved addresses</h3>

                                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4'>

                                        {addresses.map((addr, i) => (

                                            <div
                                                key={addr.uid}
                                                className='animate-fade-in relative border border-gray-200 md:border-gray-00 rounded-lg md:rounded-xl p-4 hover:border-gray-200 shadow-xs hover:shadow-sm transition-colors bg-gray-50/50'
                                                style={{ animationDelay: `${i * 40}ms` }}
                                            >

                                                {/* Type badge */}
                                                <div className='flex items-center gap-2 mb-3'>
                                                    <span className={`inline-flex items-center gap-1.5 text-mobile-1 font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${addr.addressType === 'Home' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                                                        {addr.addressType === 'Home' ? <FaHome className='text-9px' /> : <FaBriefcase className='text-9px' />}
                                                        {addr.addressType}
                                                    </span>
                                                    <span className='font-bold text-gray-800 text-sm truncate'>{addr.full_name}</span>
                                                </div>

                                                <p className='text-xs text-gray-500 leading-relaxed mb-2 pr-14'>
                                                    {addr.address_line}, {addr.city}, {addr.state} — <span className='font-semibold text-gray-700'>{addr.pincode}</span>
                                                </p>

                                                <div className='flex items-center gap-1.5 text-xs text-gray-500'>
                                                    <span className='font-semibold text-gray-600'>📞</span>
                                                    {addr.phone}
                                                </div>

                                                {/* Action buttons */}
                                                <div className='absolute top-3 right-3 flex flex-col gap-1.5'>
                                                    <button
                                                        onClick={() => handleOpenEditForm(addr)}
                                                        disabled={deletingId === addr.uid}
                                                        className='cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm disabled:opacity-50'
                                                    >
                                                        <FaPen className='text-mobile-2' />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteAddress(addr)}
                                                        disabled={deletingId === addr.uid}
                                                        className='cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm disabled:opacity-50'
                                                    >
                                                        {deletingId === addr.uid
                                                            ? <ImSpinner3 className='text-sm animate-spin' />
                                                            : <MdDelete className='text-sm' />}
                                                    </button>
                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </>

                            )

                        ) : (

                            <AddressForm
                                formData={formData}
                                setFormData={setFormData}
                                onSubmit={handleSubmit}
                                onCancel={addresses.length > 0 ? closeForm : undefined}
                                submitLabel={editingId ? "Update Address" : "Save Address"}
                                loading={editingId ? isEditing : isAdding}
                            />

                        )}
                    </div>

                </div>

            )}

        </div>

    )

}

export default MyAddresses;


