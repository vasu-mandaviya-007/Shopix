import api from "./axiosInstance";


export const getBanners = () => api.get("/products/banners");


export const getCategoryList = async () => {
    const response = await api.get("/categories/")
    return response.data.categories || [];
}


export const getBrandList = async () => {
    const response = await api.get(`/products/brands/`);
    return response.data.brands || [];
};



export const getDealsOfTheDay = async () => {
    const response = await api.get("/products/deals-of-the-day/");
    return response.data.deals_of_the_day || [];
}


export const getFeaturedProducts = async (page = 1) => {
    const response = await api.get(`/products/homepage/?page=${page}`);
    return response.data.trending_products;
};


export const getProductDetails = async (slug) => {

    const response = await api.get(`/products/${slug}`)
    return response.data;

}


export const getProductReview = async (productId, pageNumber, sortBy) => {

    const response = await api.get(`/products/${productId}/reviews/?page=${pageNumber}&sort=${sortBy}`)

    return response.data;

}

export const addProductReview = async (productId, payload) => {

    const response = await api.post(`products/${productId}/reviews/`, payload)
    return response.data;

}

