import React from 'react'
import { Radio, Fab } from '@mui/material';
import { FaPen } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';


const AddressCard = ({ address, selectedAddress, setSelectedAddress, onDeleteRequest, openEditForm }) => {

    return (

        <div onClick={() => setSelectedAddress(address.uid)} className={`flex relative border p-3 md:p-4 gap-2 md:gap-3 rounded-lg ${selectedAddress === address.uid ? 'border-blue-200 bg-blue-50/30' : 'border-gray-200 hover:border-blue-100 transition-colors'} cursor-pointer`}>

            <div className="pt-0.5 md:pt-1">
                <Radio
                    value={address.uid}
                    checked={address.uid === selectedAddress}
                    onChange={() => setSelectedAddress(address.uid)}
                    name="radio-buttons"
                    // size="small"
                />
            </div>

            <div className='w-full items-center py-1 md:py-2 pr-12 md:pr-16'>
                <div className='flex flex-wrap items-center gap-2 md:gap-4'>
                    <h3 className='text-black/80 font-bold text-sm md:text-base'>{address.full_name}</h3>
                    <span className='bg-gray-100 border border-gray-200 text-gray-500 font-semibold px-2 py-0.5 rounded-sm text-mobile-1 md:text-xs tracking-wider uppercase' >{address.addressType}</span>
                </div>
                <p className='mt-1.5 md:mt-2 text-xs md:text-sm text-gray-600 leading-relaxed'>{address.address_line}, {address.city}, {address.state} - {address.country} <span className='text-gray-800 font-semibold'>{address.pincode}</span></p>
                <div className='flex items-center gap-1.5 mt-2 text-xs md:text-sm text-gray-600'>
                    <span className="font-semibold text-gray-700">Mobile : </span>
                    <span>{address.phone}</span>
                </div>
            </div>

            <div className='absolute top-2 right-2 flex flex-col gap-1.5 md:gap-2'>
                <Fab color="primary" size='small' className='scale-75 md:scale-[0.8] z-1! shadow-sm!' onClick={(e) => { e.stopPropagation(); openEditForm(address); }} aria-label="Edit">
                    <FaPen />
                </Fab>
                <Fab color="error" size='small' className='scale-75 md:scale-[0.8] z-1! shadow-sm!' onClick={(e) => { e.stopPropagation(); onDeleteRequest(address); }} aria-label="Delete">
                    <MdDelete />
                </Fab>
            </div>

        </div>
    )
}

export default AddressCard;






