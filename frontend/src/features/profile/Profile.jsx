import { Button, TextField } from '@mui/material'
import React, { useRef, useState, useEffect } from 'react'
import { FaPen, FaCamera } from 'react-icons/fa'
import default_avatar from "../../assets/default-avatar.png"
import { toast } from 'react-toastify'
import { ImSpinner3 } from 'react-icons/im'
import { MdEmail, MdPhone, MdPerson } from 'react-icons/md'
import { updateUser } from '../../api/authApi'
import { ProfileSkeleton } from '../../components/skeleton/ProfileDashboadSkeletons'
import { useAuthStore } from '../../store/authStore'
import { HiChevronLeft } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const profilePicRef = useRef(null);
    const navigate = useNavigate();

    const user = useAuthStore((state) => state.user);
    const fetchUser = useAuthStore((state) => state.fetchUser);
    const authLoading = useAuthStore((state) => state.authLoading);

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [profilePic, setProfilePic] = useState("");

    const [profile, setProfile] = useState({
        email: '', first_name: '', last_name: '', phone_number: '', profile_pic: '',
    });

    useEffect(() => {
        if (user) setProfile(user);
    }, [user]);

    const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

    const handleImageChange = (e) => {
        const image = e.target.files[0];
        if (image) {
            setProfile({ ...profile, profile_pic: URL.createObjectURL(image) });
            setProfilePic(image);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        const formData = new FormData();
        formData.append('first_name', profile.first_name || '');
        formData.append('last_name', profile.last_name || '');
        formData.append('phone_number', profile.phone_number || '');
        if (profilePic) formData.append('profile_pic', profilePic);

        try {
            await updateUser(formData);
            setProfilePic(null);
            setIsEditing(false);
            await fetchUser();
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error(error.response?.data?.error || error.response?.data?.detail || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setProfile(user);
        setProfilePic("");
        setIsEditing(false);
    };

    const handleBack = () => isEditing ? handleCancel() : navigate("/profile");

    if (authLoading) return <ProfileSkeleton />;

    const inputConfig = [
        { name: 'first_name', label: 'First Name', icon: MdPerson },
        { name: 'last_name', label: 'Last Name', icon: MdPerson },
        { name: 'email', label: 'Email', icon: MdEmail, disabled: true },
        { name: 'phone_number', label: 'Phone Number', icon: MdPhone },
    ];

    return (
        <div className='bg-white'>

            {/* ── Responsive Header (Mobile + Desktop Merged) ── */}
            <div className='flex items-center justify-between px-3 py-3 lg:px-8 lg:py-8 border-b border-gray-100 lg:border-none mb-0 lg:mb-2 bg-white'>
                <div className='flex items-center gap-2 lg:gap-0 min-w-0'>
                    <button
                        onClick={handleBack}
                        className='lg:hidden h-9 w-9 flex items-center justify-center rounded-full text-gray-600 active:bg-gray-100 transition-colors shrink-0'
                    >
                        <HiChevronLeft size={22} />
                    </button>
                    <div>
                        <h1 className='text-sm lg:text-lg font-semibold lg:font-bold text-gray-900 truncate'>Personal Information</h1>
                        <p className='hidden lg:block text-sm text-gray-400 mt-0.5'>Manage your personal details</p>
                    </div>
                </div>

                {!isEditing && (
                    <Button
                        onClick={() => setIsEditing(true)}
                        variant='outlined'
                        size="small"
                        startIcon={<FaPen size={11} />}
                        className="rounded-md! lg:rounded-lg! border-primary-300! text-primary-600! hover:border-primary-400! capitalize! text-xs! lg:text-sm! shrink-0"
                    >
                        Edit
                    </Button>
                )}
            </div>

            <div className='px-4 py-6 sm:px-6 lg:px-8 lg:py-0'>

                {/* ── Avatar ── */}
                <div className='flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-center gap-3 sm:gap-5 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-100'>
                    <div
                        onClick={() => isEditing && !loading && profilePicRef.current.click()}
                        className={`relative h-24 w-24 sm:h-24 sm:w-24 rounded-2xl overflow-hidden shrink-0 shadow-md ${isEditing && !loading ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                        <input ref={profilePicRef} onChange={handleImageChange} type="file" accept='.png,.jpg,.jpeg' className='hidden' />
                        <img src={profile?.profile_pic || default_avatar} className='w-full h-full object-cover' alt="Profile" />
                        
                        {isEditing && !loading && (
                            <div className='absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-2xl'>
                                <FaCamera className='text-white text-lg mb-1' />
                                <span className='text-white text-mobile-1 font-semibold'>Change</span>
                            </div>
                        )}
                    </div>

                    <div>
                        <h2 className='font-bold text-gray-900 text-base'>
                            {profile?.first_name} {profile?.last_name}
                        </h2>
                        <p className='text-gray-400 text-sm mt-0.5 truncate max-w-56 sm:max-w-none'>
                            {profile?.email}
                        </p>
                        {isEditing && <p className='text-xs text-blue-500 font-medium mt-1.5'>Tap photo to change</p>}
                    </div>
                </div>

                {/* ── Form Fields (Mapped via Array) ── */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5'>
                    {inputConfig.map(({ name, label, icon: Icon, disabled }) => (
                        <div key={name}>
                            <label className='text-xs sm:text-sm font-semibold text-gray-600 mb-1.5 flex items-center gap-1.5'>
                                <Icon className='text-gray-400' /> {label}
                            </label>
                            <TextField
                                name={name}
                                value={profile?.[name] || ""}
                                onChange={handleChange}
                                disabled={disabled || !isEditing || loading}
                                fullWidth
                                sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
                            />
                        </div>
                    ))}
                </div>

                {/* ── Action Buttons ── */}
                {isEditing && (
                    <div className='flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8 pt-5 border-t border-gray-100'>
                        <Button
                            onClick={handleSave}
                            disabled={loading}
                            loading={loading}
                            loadingIndicator={<ImSpinner3 className='text-base animate-spin' />}
                            loadingPosition='start'
                            variant='contained'
                            fullWidth
                            className='py-2.5! rounded-lg! shadow-none! capitalize! text-sm! bg-primary-500! hover:bg-primary-600!'
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                        <Button
                            onClick={handleCancel}
                            disabled={loading}
                            variant='outlined'
                            fullWidth
                            className='py-2.5! rounded-lg! capitalize! text-sm! border-gray-200! text-gray-600! hover:bg-gray-50!'
                        >
                            Cancel
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;