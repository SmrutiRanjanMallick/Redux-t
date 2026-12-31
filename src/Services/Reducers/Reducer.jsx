import { ADD_TO_CART, REMOVE_TO_CART } from "../Constants";

const initialState = {
    cardData: []
};

export default function cardItems(state = initialState, action) {

    switch (action.type) {

        case ADD_TO_CART:

            console.warn("ADD REDUCER", action);

            return {
                ...state,
                cardData: [...state.cardData, action.data]
            };

        case REMOVE_TO_CART:

            console.warn("REMOVE REDUCER", action);

            return {
                ...state,
                cardData: state.cardData.filter(
                    (item, index) =>
                        index !== state.cardData.findIndex(
                            cartItem =>
                                cartItem.name === action.data.name
                        )
                )
            };

        default:
            return state;
    }
}