import api from "./axiosInstance"


export const fetchOrders = async () => {

    const response = await api.post(`/orders/my_orders/`, {})
    return response.data;

}


export const createCheckoutSession = async (payload) => {

    const response = await api.post("/orders/create-checkout-session/", payload)
    return response.data;

}




