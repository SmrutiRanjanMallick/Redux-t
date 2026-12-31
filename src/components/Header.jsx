
import React from "react";

function Header(props) {
   console.warn("Header",props)
    return (
        <div>
            <div className="add-to-cart">
                <span className="cart-count">
                    {props.cardData.length}
                </span>

                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWElogRn9IuEGFBcaH9pBbn5S9dLmgH0QO8HEuFFIjCIbZ7ucybcXP0nc&s"
                    alt=""
                />
            </div>
        </div>
    );
}

export default Header;
