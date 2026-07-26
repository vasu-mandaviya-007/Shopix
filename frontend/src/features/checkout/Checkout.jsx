import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import { Button } from '@mui/material';

import Stepper from './components/Stepper';
import ConfirmDialog from '../../components/UI/ConfirmDialog';
import AddressCard from './components/AddressCard.jsx';
import AddressForm from '../addresses/components/AddressForm.jsx'; 
import OrderSummery from './components/OrderSummery.jsx';
import ReviewItemsList from './components/ReviewItemsList.jsx';

import { FaMapLocationDot, FaPlus } from 'react-icons/fa6';

import { useAuthStore } from '../../store/authStore.js';
import { useCartStore } from '../../store/cartStore.js';
import { useAddresses, EMPTY_ADDRESS_FORM, validateAddressForm } from '../../hooks/useAddresses';
import { createCheckoutSession } from '../../api/orderApi.js';

const Checkout = () => {

    const cart = useCartStore(state => state.cart);
    const cartLoading = useCartStore(state => state.isCartLoading);

    const navigate = useNavigate();
    const isAuthenticated = useAuthStore(state => !!state.user);

    const {
        addresses: address, isLoading: addressLoading, isError: addressHasError, refetch: refetchAddresses,
        addAddress, updateAddress, deleteAddress,
        isAdding, isEditing,
    } = useAddresses();

    const [selectedAddress, setSelectedAddress] = useState(null)
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false)
    const [showForm, setShowForm] = useState(false)

    const [step, setStep] = useState('address')

    const [formData, setFormData] = useState(EMPTY_ADDRESS_FORM)
    const [addressToDelete, setAddressToDelete] = useState(null);

    useEffect(() => {
        if (!addressLoading && address.length > 0 && !selectedAddress) {
            setSelectedAddress(address[0].uid);
        }
        if (!addressLoading && address.length === 0) {
            setShowForm(true);
        }
    }, [addressLoading, address])

    const handleSubmitAddress = async () => {
        const validationError = validateAddressForm(formData)
        if (validationError) {
            toast.error(validationError)
            return
        }
        try {
            if (editingId) {
                const response = await updateAddress(editingId, formData)
                if (response.data.success) {
                    setShowForm(false)
                    setEditingId(null)
                }
            } else {
                const response = await addAddress(formData)
                if (response.data.success) {
                    setShowForm(false)
                    setSelectedAddress(response.data.address.uid)
                }
            }
        } catch (e) {
            // toasts already handled inside useAddresses
        }
    }

    const handleDeleteAddress = async (addressToRemove) => {
        if (!addressToRemove) return
        try {
            await deleteAddress(addressToRemove.uid)
            if (selectedAddress === addressToRemove.uid) {
                const remaining = address.filter(a => a.uid !== addressToRemove.uid)
                if (remaining.length > 0) {
                    setSelectedAddress(remaining[0].uid)
                } else {
                    setSelectedAddress(null)
                    setShowForm(true)
                }
            }
        } catch (e) {
            // toast already handled inside useAddresses
        }
    }

    const handleOpenAddForm = () => {
        setEditingId(null);
        setFormData(EMPTY_ADDRESS_FORM)
        setShowForm(true);
    };

    const handleOpenEditForm = (addr) => {
        setEditingId(addr.uid);
        setFormData({
            addressType: addr.addressType,
            full_name: addr.full_name,
            phone: addr.phone,
            alternative_phone: addr.alternative_phone,
            address_line: addr.address_line,
            state: addr.state,
            city: addr.city,
            pincode: addr.pincode,
            landmark: addr.landmark
        });
        setShowForm(true);
    };

    const handlePayment = async () => {

        if (!deliveryAddress) {
            toast.error("Please select a delivery address.");
            return;
        }

        if (!cart?.cart_items?.length) {
            toast.error("Your cart is empty.");
            navigate("/cart");
            return;
        }

        setLoading(true)
        try {

            const payload = {
                cartItems: cart.cart_items,
                addressType: deliveryAddress.addressType,
                full_name: deliveryAddress.full_name,
                phone: deliveryAddress.phone,
                alternative_phone: deliveryAddress.alternative_phone,
                address_line: deliveryAddress.address_line,
                city: deliveryAddress.city,
                state: deliveryAddress.state,
                pincode: deliveryAddress.pincode,
                landmark: deliveryAddress.landmark,
            }

            const data = await createCheckoutSession(payload)

            if (!data?.checkout_url) {
                throw new Error("Failed to Initiate Payment")
            }

            window.location.href = data.checkout_url;
        } catch (err) {
            console.error(err)
            toast.error("Failed to Initiate Payment")
        } finally {
            setTimeout(() => {
                setLoading(false)
            }, 2000);
        }

    };

    useEffect(() => {
        if (loading || cartLoading) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };

    }, [loading, cartLoading]);

    useEffect(() => {
        if (!cartLoading && (!cart || !cart.cart_items || cart.cart_items.length === 0)) {
            navigate('/cart');
        }
    }, [cart, cartLoading, navigate]);

    useEffect(() => {
        if (step === 'review' && !selectedAddress) {
            setStep('address');
        }
    }, [step, selectedAddress]);

    const deliveryAddress = address.find(a => a.uid === selectedAddress);

    if (cartLoading) {
        return (
            <div className='min-h-screen'>
                <div className="fixed inset-0 bg-white/60 z-9999 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-gray-700 font-medium">Loading Your Order Details...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (

        <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl">

            {loading && (
                <div className="fixed inset-0 bg-white/60 z-9999 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-gray-700 font-medium">Processing...</p>
                    </div>
                </div>
            )}

            <Stepper activeStep={step === 'review' ? 3 : 2} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mt-6 md:mt-8" >

                <div className="lg:col-span-2 space-y-6">

                    {step === 'address' && (
                        <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">

                            <div className="p-4 md:p-6 flex justify-between items-center gap-3 sm:gap-0 border-b border-gray-200 bg-gray-50/50">

                                <h2 className="text-sm sm:text-lg md:text-xl font-semibold text-gray-800">
                                    {
                                        !showForm
                                            ? "Select Delivery Address"
                                            : editingId
                                                ? "Edit Delivery Address"
                                                : "Add New Address"
                                    }
                                </h2>

                                {!showForm && !addressLoading && !addressHasError && (
                                    <Button
                                        onClick={handleOpenAddForm}
                                        variant="contained"
                                        size="small"
                                        sx={{
                                            fontSize: { xs: '0.60rem', sm: '0.875rem' },
                                            px: { xs: 2, sm: 3 },
                                            py: { xs: 0.7, sm: 1 },
                                            '& .MuiButton-startIcon svg': {
                                                fontSize: { xs: '0.50rem', sm: '0.875rem' }
                                            }
                                        }}
                                        startIcon={<FaPlus className="text-xs sm:text-sm!" />}
                                    >
                                        Add New Address
                                    </Button>
                                )}

                            </div>

                            <div className="divide-y flex flex-col gap-4 p-3 md:p-4 divide-gray-200">

                                {addressLoading && (
                                    <div className="flex flex-col items-center justify-center py-10 gap-3">
                                        <div className="w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
                                        <p className="text-sm text-gray-500 font-medium">Loading your addresses...</p>
                                    </div>
                                )}

                                {!addressLoading && addressHasError && (
                                    <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
                                        <p className="text-sm text-gray-500 font-medium">Couldn't load your saved addresses.</p>
                                        <Button onClick={refetchAddresses} variant='outlined' size="small">
                                            Try Again
                                        </Button>
                                    </div>
                                )}

                                {!addressLoading && !addressHasError && (
                                    !showForm
                                        ? (
                                            <>
                                                {address.map((addr) => (
                                                    <AddressCard
                                                        key={addr.uid}
                                                        address={addr}
                                                        selectedAddress={selectedAddress}
                                                        setSelectedAddress={setSelectedAddress}
                                                        openEditForm={handleOpenEditForm}
                                                        onDeleteRequest={setAddressToDelete}
                                                    />
                                                ))}

                                                {address.length > 0 && (
                                                    <Button
                                                        onClick={() => setStep('review')}
                                                        disabled={!selectedAddress}
                                                        variant='contained'
                                                        className='w-full h-11 md:h-12 mt-2'
                                                    >
                                                        Continue to Review
                                                    </Button>
                                                )}
                                            </>
                                        )
                                        : (
                                            <div className='px-2 md:px-5 py-2'>
                                                <AddressForm
                                                    formData={formData}
                                                    setFormData={setFormData}
                                                    onSubmit={handleSubmitAddress}
                                                    onCancel={address.length > 0 ? () => { setShowForm(false); setEditingId(null); } : undefined}
                                                    submitLabel={editingId ? "Update Address" : "Save Address"}
                                                    loading={editingId ? isEditing : isAdding}
                                                />
                                            </div>
                                        )
                                )}

                            </div>

                        </div>
                    )}

                    {step === 'review' && (

                        <div className="space-y-6">

                            <div className="bg-white shadow-lg shadow-zinc-200/30 border border-zinc-200/50 rounded-lg overflow-hidden">

                                <div className="p-4 md:p-5 flex justify-between items-center gap-3 border-b border-gray-200 bg-zinc-50">
                                    <h2 className="flex items-center gap-3 text-base md:text-lg font-bold text-zinc-800"> <FaMapLocationDot /> Deliver To</h2>
                                    <button
                                        onClick={() => setStep('address')}
                                        className="text-sm cursor-pointer font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
                                    >
                                        Change
                                    </button>
                                </div>

                                <div className="p-4 md:p-6">
                                    <div className='flex flex-wrap items-center gap-2 mb-1.5'>
                                        <h3 className='text-black/80 font-bold text-sm md:text-base'>{deliveryAddress?.full_name}</h3>
                                        <span className='bg-gray-100 border border-gray-200 text-gray-500 font-semibold px-2 py-0.5 rounded-sm text-mobile-1 md:text-xs tracking-wider uppercase'>{deliveryAddress?.addressType}</span>
                                    </div>
                                    <p className='text-xs md:text-sm text-gray-600 leading-relaxed'>
                                        {deliveryAddress?.address_line}, {deliveryAddress?.city}, {deliveryAddress?.state} <span className='text-gray-800 font-semibold'>{deliveryAddress?.pincode}</span>
                                    </p>
                                    <div className='flex items-center gap-1.5 mt-2 text-xs md:text-sm text-gray-600'>
                                        <span className="font-semibold text-gray-700">Mobile : </span>
                                        <span>{deliveryAddress?.phone}</span>
                                    </div>
                                </div>

                            </div>

                            <ReviewItemsList cartEntries={cart?.cart_items || []} />

                        </div>
                    )}

                    <ConfirmDialog
                        open={!!addressToDelete}
                        title="Remove Address"
                        message="Are you sure you want to remove this address?"
                        confirmText="Remove"
                        onConfirm={() => {
                            handleDeleteAddress(addressToDelete);
                            setAddressToDelete(null);
                        }}
                        onCancel={() => setAddressToDelete(null)}
                    />

                </div>

                <OrderSummery
                    cart={cart}
                    showItems={step === 'address'}
                    action={step === 'review' ? { label: 'Place Order & Pay', onClick: handlePayment, loading } : null}
                />

            </div >

        </div >

    )
}

export default Checkout;