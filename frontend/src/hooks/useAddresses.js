import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { fetchAddresses, addAddress, updateAddress, deleteAddress } from '../api/addressApi';

// Both MyAddresses.jsx and Checkout.jsx need the exact same data +
// mutations (fetch / add / edit / delete). Earlier they each re-implemented
// this with their own useState/axios calls, and one copy (MyAddresses) had
// gone stale — it still called setAddresses() from a useState that had
// been commented out, which would crash at runtime the moment someone hit
// add/edit/delete. Centralizing here fixes that and keeps both pages in
// sync via the react-query cache.

export const ADDRESSES_QUERY_KEY = ['addresses'];

export const EMPTY_ADDRESS_FORM = {
    addressType: "Home",
    full_name: "",
    phone: "",
    alternative_phone: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
};

export function validateAddressForm(formData) {
    if (!formData.full_name?.trim()) return "Please enter full name.";
    if (!formData.phone || formData.phone.length !== 10) return "Please enter a valid 10-digit phone number.";
    if (!formData.address_line?.trim()) return "Please enter your address.";
    if (!formData.state || formData.state === "default") return "Please select a state.";
    if (!formData.city || formData.city === "default") return "Please select a city.";
    if (!formData.pincode || formData.pincode.length !== 6) return "Please enter a valid 6-digit pincode.";
    return null;
}

export function useAddresses() {
    const queryClient = useQueryClient();

    const {
        data: addresses = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ADDRESSES_QUERY_KEY,
        queryFn: async () => {
            const res = await fetchAddresses();
            return res.data.addresses || [];
        },
        staleTime: 60 * 60 * 1000,
    });

    const addMutation = useMutation({
        mutationFn: (formData) => addAddress(formData),
        onSuccess: (response) => {
            if (response.data.success) {
                queryClient.setQueryData(ADDRESSES_QUERY_KEY, (old = []) => [...old, response.data.address]);
                toast.success("Address Added.");
            } else {
                toast.error(response?.data?.error || "Failed to Add Address");
            }
        },
        onError: (e) => toast.error(e.response?.data?.error || "Failed to Add Address"),
    });

    const editMutation = useMutation({
        mutationFn: ({ uid, formData }) => updateAddress(uid, formData),
        onSuccess: (response, variables) => {
            if (response.data.success) {
                queryClient.setQueryData(ADDRESSES_QUERY_KEY, (old = []) =>
                    old.map((a) => (a.uid === variables.uid ? response.data.address : a))
                );
                toast.success("Address Updated.");
            } else {
                toast.error(response?.data?.error || "Failed to Update Address");
            }
        },
        onError: (e) => toast.error(e.response?.data?.error || "Failed to Update Address"),
    });

    const deleteMutation = useMutation({
        mutationFn: (uid) => deleteAddress(uid),
        onSuccess: (response, uid) => {
            if (response.data.success) {
                queryClient.setQueryData(ADDRESSES_QUERY_KEY, (old = []) => old.filter((a) => a.uid !== uid));
                toast.success("Address deleted.");
            } else {
                toast.error(response?.data?.error || "Failed to delete");
            }
        },
        onError: (e) => toast.error(e.response?.data?.error || "Failed to delete address"),
    });

    return {
        addresses,
        isLoading,
        isError,
        error,
        refetch,

        // Each returns the raw axios response, same shape callers used before
        // (response.data.success / response.data.address), so calling code
        // barely changes.
        addAddress: addMutation.mutateAsync,
        updateAddress: (uid, formData) => editMutation.mutateAsync({ uid, formData }),
        deleteAddress: deleteMutation.mutateAsync,

        isAdding: addMutation.isPending,
        isEditing: editMutation.isPending,
        // uid currently being deleted, or null — handy for per-row spinners
        deletingId: deleteMutation.isPending ? deleteMutation.variables : null,
    };
}