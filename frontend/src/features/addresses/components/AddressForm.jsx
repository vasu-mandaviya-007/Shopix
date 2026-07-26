
// import React, { useEffect, useState } from 'react'
// import { Button, TextField, Select, MenuItem } from '@mui/material';
// import { PatternFormat } from 'react-number-format';
// import { PiSpinner } from 'react-icons/pi';
// import { FaHome, FaBriefcase } from 'react-icons/fa';
// import { states } from '../../../constants/states';


// const inputSx = {
//     '& .MuiFormHelperText-root': { mx: "0 !important" },
//     '& .MuiOutlinedInput-root': { borderRadius: '5px', fontSize: '13px' },
//     '& .MuiInputBase-input': { py: "12.5px", fontSize: { xs: '13px', sm: '13px', md: '14px' } },
// }

// const selectSx = {
//     borderRadius: '5px',
//     py: "5px",
//     fontSize: '13px',
// }

// const menuItemSx = { fontSize: { xs: '13px', sm: '13px', md: '14px' } }


// // Field-level rules — each returns an error string or "" when valid.
// const validators = {
//     full_name: (v) => (!v?.trim() ? "Please enter your full name" : ""),
//     phone: (v) => (!v || v.length !== 10 ? "Enter a valid 10-digit phone number" : ""),
//     address_line: (v) => (!v?.trim() ? "Please enter your address" : ""),
//     state: (v) => (!v || v === "default" ? "Please select a state" : ""),
//     city: (v) => (!v || v === "default" ? "Please select a city" : ""),
//     pincode: (v) => (!v || v.length !== 6 ? "Enter a valid 6-digit pincode" : ""),
//     // optional fields — only flagged once something invalid is actually typed in
//     alternative_phone: (v) => (v && v.length !== 10 ? "Enter a valid 10-digit phone number" : ""),
// }

// const AddressForm = ({
//     formData,
//     setFormData,
//     onSubmit,
//     onCancel,
//     submitLabel = "Save Address",
//     loading = false,
// }) => {

//     const [errors, setErrors] = useState({})
//     const [touched, setTouched] = useState({})

//     const fieldError = (name) => (touched[name] ? errors[name] : "")

//     const validateField = (name, value) => validators[name] ? validators[name](value) : ""

//     const setFieldValue = (name, value) => {
//         setFormData(prev => ({ ...prev, [name]: value }))
//         if (touched[name]) {
//             setErrors(prev => ({ ...prev, [name]: validateField(name, value) }))
//         }
//     }

//     const handleInputChange = (e) => setFieldValue(e.target.name, e.target.value)

//     const handleStateChange = (e) => {
//         const value = e.target.value
//         setFormData(prev => ({ ...prev, state: value, city: "" }))
//         setErrors(prev => ({
//             ...prev,
//             state: touched.state ? validateField('state', value) : prev.state,
//             city: "", // city was just reset, its old error no longer applies
//         }))
//     }

//     const handleBlur = (name) => {
//         setTouched(prev => ({ ...prev, [name]: true }))
//         setErrors(prev => ({ ...prev, [name]: validateField(name, formData[name]) }))
//     }

//     const handleSubmit = () => {
//         const newErrors = {}
//         Object.keys(validators).forEach((field) => {
//             newErrors[field] = validateField(field, formData[field])
//         })
//         setErrors(newErrors)
//         setTouched(Object.keys(validators).reduce((acc, k) => ({ ...acc, [k]: true }), {}))

//         const hasErrors = Object.values(newErrors).some(Boolean)
//         if (hasErrors) return
//         onSubmit()
//     }

//     useEffect(() => {

//         window.history.pushState({ addressFormOpen: true }, '');

//         const handlePopState = () => {
//             onCancel();
//         }
//         window.addEventListener("popstate", handlePopState);

//         return () => window.removeEventListener("popstate", handlePopState);

//     }, [])

//     const handleClose = () => {
//         if (window.history.state?.addressFormOpen) {
//             window.history.back();
//         } else {
//             onCancel();
//         }
//     };

//     return (

//         <div className='max-w-2xl'>

//             {/* Address Type */}
//             <div className='mb-5'>
//                 <label className='block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide'>Address Type</label>
//                 <div className="flex gap-3">
//                     {["Home", "Work"].map((label) => (
//                         <button
//                             key={label}
//                             type="button"
//                             onClick={() => setFormData(prev => ({ ...prev, addressType: label }))}
//                             className={`flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${formData.addressType === label
//                                 ? "bg-slate-800 text-white border-slate-800"
//                                 : "text-gray-500 border-gray-200 hover:bg-gray-50"
//                                 }`}
//                         >
//                             {label === 'Home' ? <FaHome className='text-mobile-2' /> : <FaBriefcase className='text-mobile-2' />}
//                             {label}
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             <div className='space-y-4'>

//                 {/* Name + Phone */}
//                 <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Full Name</label>
//                         <TextField
//                             size="small"
//                             sx={inputSx}
//                             placeholder='Enter your name'
//                             name='full_name'
//                             value={formData.full_name || ""}
//                             onChange={handleInputChange}
//                             onBlur={() => handleBlur('full_name')}
//                             error={Boolean(fieldError('full_name'))}
//                             helperText={fieldError('full_name')}
//                             fullWidth
//                         />
//                     </div>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Phone Number</label>
//                         <div className={`phone-wrapper ${fieldError('phone') ? 'phone-wrapper-error' : 'phone-wrapper-normal'}`}>
//                             <span className={"phone-prefix"}>+91</span>
//                             <PatternFormat
//                                 value={formData.phone}
//                                 onValueChange={(values) => setFieldValue('phone', values.value)}
//                                 onBlur={() => handleBlur('phone')}
//                                 className={"phone-input"}
//                                 placeholder='98765 43210'
//                                 format="##### #####"
//                                 inputMode="numeric"
//                             />
//                         </div>
//                         {fieldError('phone') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('phone')}</p>}
//                     </div>
//                 </div>

//                 {/* Address */}
//                 <div>
//                     <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Address</label>
//                     <TextField
//                         multiline
//                         rows={3}
//                         size="small"
//                         sx={inputSx}
//                         placeholder='Area and street'
//                         name='address_line'
//                         value={formData.address_line || ""}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur('address_line')}
//                         error={Boolean(fieldError('address_line'))}
//                         helperText={fieldError('address_line')}
//                         fullWidth
//                     />
//                 </div>

//                 {/* State + City + Pincode */}
//                 <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>State</label>
//                         <Select
//                             size="small"
//                             name='state'
//                             value={formData.state || "default"}
//                             onChange={handleStateChange}
//                             onBlur={() => handleBlur('state')}
//                             error={Boolean(fieldError('state'))}
//                             fullWidth
//                             sx={{ ...selectSx, fontSize: '13px' }}
//                         >
//                             <MenuItem sx={menuItemSx} value="default">Select State</MenuItem>
//                             {states.map(s => <MenuItem sx={menuItemSx} key={s.id} value={s.name}>{s.name}</MenuItem>)}
//                         </Select>
//                         {fieldError('state') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('state')}</p>}
//                     </div>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>City</label>
//                         <Select
//                             size="small"
//                             name='city'
//                             value={formData.city || "default"}
//                             onChange={handleInputChange}
//                             onBlur={() => handleBlur('city')}
//                             error={Boolean(fieldError('city'))}
//                             fullWidth
//                             sx={{ ...selectSx, fontSize: '13px' }}
//                         >
//                             <MenuItem sx={menuItemSx} value="default">Select City</MenuItem>
//                             {states.find(s => s.name === formData.state)?.cities?.map((city, i) => (
//                                 <MenuItem sx={menuItemSx} key={i} value={city}>{city}</MenuItem>
//                             ))}
//                         </Select>
//                         {fieldError('city') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('city')}</p>}
//                     </div>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Pincode</label>
//                         <PatternFormat
//                             name='pincode'
//                             value={formData.pincode}
//                             onValueChange={(values) => setFieldValue('pincode', values.value)}
//                             onBlur={() => handleBlur('pincode')}
//                             className={`pattern-input ${fieldError('pincode') ? 'pattern-input-err' : ''}`}
//                             placeholder='Pincode'
//                             format="######"
//                             inputMode="numeric"
//                         />
//                         {fieldError('pincode') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('pincode')}</p>}
//                     </div>
//                 </div>

//                 {/* Landmark + Alt Phone */}
//                 <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Landmark <span className='text-gray-400 font-normal'>(Optional)</span></label>
//                         <TextField size="small" sx={inputSx} name='landmark' value={formData.landmark || ""} onChange={handleInputChange} placeholder='Nearby landmark' fullWidth />
//                     </div>
//                     <div>
//                         <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Alt. Phone <span className='text-gray-400 font-normal'>(Optional)</span></label>
//                         <div className={`phone-wrapper ${fieldError('alternative_phone') ? 'phone-wrapper-error' : 'phone-wrapper-normal'}`}>
//                             <span className={"phone-prefix"}>+91</span>
//                             <PatternFormat
//                                 name='alternative_phone'
//                                 value={formData.alternative_phone}
//                                 onValueChange={(values) => setFieldValue('alternative_phone', values.value)}
//                                 onBlur={() => handleBlur('alternative_phone')}
//                                 className={"phone-input"}
//                                 placeholder='98765 43210'
//                                 format="##### #####"
//                                 inputMode="numeric"
//                             />
//                         </div>
//                         {fieldError('alternative_phone') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('alternative_phone')}</p>}
//                     </div>
//                 </div>

//             </div>

//             {/* Form Actions */}
//             <div className='flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-gray-100'>

//                 <Button
//                     onClick={handleSubmit}
//                     loading={loading}
//                     loadingPosition='start'
//                     loadingIndicator={<PiSpinner className='text-base text-gray-200 animate-spin' />}
//                     variant='contained'
//                     fullWidth
//                     className='h-11! rounded-lg!  capitalize! bg-zinc-800! hover:bg-zinc-700!'
//                 >
//                     {submitLabel}
//                 </Button>

//                 {onCancel && (
//                     <Button
//                         onClick={handleClose}
//                         disabled={loading}
//                         variant='outlined'
//                         fullWidth
//                         className='h-11! rounded-lg! capitalize! border-gray-200! text-gray-600! hover:bg-gray-50!'
//                     >
//                         Cancel
//                     </Button>
//                 )}

//             </div>

//         </div>
//     )
// }

// export default AddressForm;











 
import React, { useState } from 'react'
import { Button, TextField, Select, MenuItem } from '@mui/material';
import { PatternFormat } from 'react-number-format';
import { PiSpinner } from 'react-icons/pi';
import { FaHome, FaBriefcase } from 'react-icons/fa';
import { states } from '../../../constants/states';


const inputSx = {
    '& .MuiFormHelperText-root': { mx: "0 !important" },
    '& .MuiOutlinedInput-root': { borderRadius: '5px', fontSize: '13px' },
    '& .MuiInputBase-input': { py: "12.5px", fontSize: { xs: '13px', sm: '13px', md: '14px' } },
}

const selectSx = {
    borderRadius: '5px',
    py: "5px",
    fontSize: '13px',
}

const menuItemSx = { fontSize: { xs: '13px', sm: '13px', md: '14px' } }


// Field-level rules — each returns an error string or "" when valid.
const validators = {
    full_name: (v) => (!v?.trim() ? "Please enter your full name" : ""),
    phone: (v) => (!v || v.length !== 10 ? "Enter a valid 10-digit phone number" : ""),
    address_line: (v) => (!v?.trim() ? "Please enter your address" : ""),
    state: (v) => (!v || v === "default" ? "Please select a state" : ""),
    city: (v) => (!v || v === "default" ? "Please select a city" : ""),
    pincode: (v) => (!v || v.length !== 6 ? "Enter a valid 6-digit pincode" : ""),
    // optional fields — only flagged once something invalid is actually typed in
    alternative_phone: (v) => (v && v.length !== 10 ? "Enter a valid 10-digit phone number" : ""),
}


const AddressForm = ({
    formData,
    setFormData,
    onSubmit,
    onCancel,
    submitLabel = "Save Address",
    loading = false,
}) => {

    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})

    const fieldError = (name) => (touched[name] ? errors[name] : "")

    const validateField = (name, value) => validators[name] ? validators[name](value) : ""

    const setFieldValue = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }))
        if (touched[name]) {
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }))
        }
    }

    const handleInputChange = (e) => setFieldValue(e.target.name, e.target.value)

    const handleStateChange = (e) => {
        const value = e.target.value
        setFormData(prev => ({ ...prev, state: value, city: "" }))
        setErrors(prev => ({
            ...prev,
            state: touched.state ? validateField('state', value) : prev.state,
            city: "", // city was just reset, its old error no longer applies
        }))
    }

    const handleBlur = (name) => {
        setTouched(prev => ({ ...prev, [name]: true }))
        setErrors(prev => ({ ...prev, [name]: validateField(name, formData[name]) }))
    }

    const handleSubmit = () => {
        const newErrors = {}
        Object.keys(validators).forEach((field) => {
            newErrors[field] = validateField(field, formData[field])
        })
        setErrors(newErrors)
        setTouched(Object.keys(validators).reduce((acc, k) => ({ ...acc, [k]: true }), {}))

        const hasErrors = Object.values(newErrors).some(Boolean)
        if (hasErrors) return
        onSubmit()
    }

    return (

        <div className='max-w-2xl'>

            {/* Address Type */}
            <div className='mb-5'>
                <label className='block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide'>Address Type</label>
                <div className="flex gap-3">
                    {["Home", "Work"].map((label) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, addressType: label }))}
                            className={`flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${formData.addressType === label
                                ? "bg-slate-800 text-white border-slate-800"
                                : "text-gray-500 border-gray-200 hover:bg-gray-50"
                                }`}
                        >
                            {label === 'Home' ? <FaHome className='text-mobile-2' /> : <FaBriefcase className='text-mobile-2' />}
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className='space-y-4'>

                {/* Name + Phone */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Full Name</label>
                        <TextField
                            size="small"
                            sx={inputSx}
                            placeholder='Enter your name'
                            name='full_name'
                            value={formData.full_name || ""}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur('full_name')}
                            error={Boolean(fieldError('full_name'))}
                            helperText={fieldError('full_name')}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Phone Number</label>
                        <div className={`phone-wrapper ${fieldError('phone') ? 'phone-wrapper-error' : 'phone-wrapper-normal'}`}>
                            <span className={"phone-prefix"}>+91</span>
                            <PatternFormat
                                value={formData.phone}
                                onValueChange={(values) => setFieldValue('phone', values.value)}
                                onBlur={() => handleBlur('phone')}
                                className={"phone-input"}
                                placeholder='98765 43210'
                                format="##### #####"
                                inputMode="numeric"
                            />
                        </div>
                        {fieldError('phone') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('phone')}</p>}
                    </div>
                </div>

                {/* Address */}
                <div>
                    <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Address</label>
                    <TextField
                        multiline
                        rows={3}
                        size="small"
                        sx={inputSx}
                        placeholder='Area and street'
                        name='address_line'
                        value={formData.address_line || ""}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur('address_line')}
                        error={Boolean(fieldError('address_line'))}
                        helperText={fieldError('address_line')}
                        fullWidth
                    />
                </div>

                {/* State + City + Pincode */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>State</label>
                        <Select
                            size="small"
                            name='state'
                            value={formData.state || "default"}
                            onChange={handleStateChange}
                            onBlur={() => handleBlur('state')}
                            error={Boolean(fieldError('state'))}
                            fullWidth
                            sx={{ ...selectSx, fontSize: '13px' }}
                        >
                            <MenuItem sx={menuItemSx} value="default">Select State</MenuItem>
                            {states.map(s => <MenuItem sx={menuItemSx} key={s.id} value={s.name}>{s.name}</MenuItem>)}
                        </Select>
                        {fieldError('state') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('state')}</p>}
                    </div>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>City</label>
                        <Select
                            size="small"
                            name='city'
                            value={formData.city || "default"}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur('city')}
                            error={Boolean(fieldError('city'))}
                            fullWidth
                            sx={{ ...selectSx, fontSize: '13px' }}
                        >
                            <MenuItem sx={menuItemSx} value="default">Select City</MenuItem>
                            {states.find(s => s.name === formData.state)?.cities?.map((city, i) => (
                                <MenuItem sx={menuItemSx} key={i} value={city}>{city}</MenuItem>
                            ))}
                        </Select>
                        {fieldError('city') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('city')}</p>}
                    </div>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Pincode</label>
                        <PatternFormat
                            name='pincode'
                            value={formData.pincode}
                            onValueChange={(values) => setFieldValue('pincode', values.value)}
                            onBlur={() => handleBlur('pincode')}
                            className={`pattern-input ${fieldError('pincode') ? 'pattern-input-err' : ''}`}
                            placeholder='Pincode'
                            format="######"
                            inputMode="numeric"
                        />
                        {fieldError('pincode') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('pincode')}</p>}
                    </div>
                </div>

                {/* Landmark + Alt Phone */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Landmark <span className='text-gray-400 font-normal'>(Optional)</span></label>
                        <TextField size="small" sx={inputSx} name='landmark' value={formData.landmark || ""} onChange={handleInputChange} placeholder='Nearby landmark' fullWidth />
                    </div>
                    <div>
                        <label className='block text-xs font-semibold text-gray-600 mb-1.5'>Alt. Phone <span className='text-gray-400 font-normal'>(Optional)</span></label>
                        <div className={`phone-wrapper ${fieldError('alternative_phone') ? 'phone-wrapper-error' : 'phone-wrapper-normal'}`}>
                            <span className={"phone-prefix"}>+91</span>
                            <PatternFormat
                                name='alternative_phone'
                                value={formData.alternative_phone}
                                onValueChange={(values) => setFieldValue('alternative_phone', values.value)}
                                onBlur={() => handleBlur('alternative_phone')}
                                className={"phone-input"}
                                placeholder='98765 43210'
                                format="##### #####"
                                inputMode="numeric"
                            />
                        </div>
                        {fieldError('alternative_phone') && <p className='text-red-500 text-mobile-2 mt-1 ml-0.5'>{fieldError('alternative_phone')}</p>}
                    </div>
                </div>

            </div>

            {/* Form Actions */}
            <div className='flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-gray-100'>

                <Button
                    onClick={handleSubmit}
                    loading={loading}
                    loadingPosition='start'
                    loadingIndicator={<PiSpinner className='text-base text-gray-200 animate-spin' />}
                    variant='contained'
                    fullWidth
                    className='h-11! rounded-lg!  capitalize! bg-zinc-800! hover:bg-zinc-700!'
                >
                    {submitLabel}
                </Button>

                {onCancel && (
                    <Button
                        onClick={onCancel}
                        disabled={loading}
                        variant='outlined'
                        fullWidth
                        className='h-11! rounded-lg! capitalize! border-gray-200! text-gray-600! hover:bg-gray-50!'
                    >
                        Cancel
                    </Button>
                )}

            </div>

        </div>
    )
}

export default AddressForm;










