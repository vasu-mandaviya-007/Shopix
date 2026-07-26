import api from "./axiosInstance";


export const fetchAddresses = () => api.post(`/orders/addresses/`, {});

export const addAddress = (data) => api.post(`/orders/addresses/add/`, data);

export const updateAddress = (id, data) => api.put(`/orders/addresses/${id}/`, data);

export const deleteAddress = (id) => api.delete(`/orders/addresses/${id}/`);