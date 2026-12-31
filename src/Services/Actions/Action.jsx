import { ADD_TO_CART, REMOVE_TO_CART } from '../Constants';

export const addToCart = (data) => {

    console.warn("ADD ACTION", data);

    return {
        data: data,
        type: ADD_TO_CART
    };
};

export const removeToCart = (data) => {

    console.warn("REMOVE ACTION", data);

    return {
        data: data,
        type: REMOVE_TO_CART
    };
};