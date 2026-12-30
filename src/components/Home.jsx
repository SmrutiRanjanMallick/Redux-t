import React from "react";


function Home() {

    return (
        <>
            <div>
                <div className="add-to-cart">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWElogRn9IuEGFBcaH9pBbn5S9dLmgH0QO8HEuFFIjCIbZ7ucybcXP0nc&s" alt="" />
                </div>
                <h2>Home Component</h2>
                <div className="cart-wrapper">
                    <div className="img-wrapper item">
                        <img src="https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/494833075/0/LE3BZQikfr-5JTkeGmsaP-Apple-iPhone-18-Pro-Max-Glacier-494833075-i-1.jpg" alt=""/>
                    </div>
                    <div className="text-wrapper item">
                        <span>
                            IPhone 18 Pro
                        </span> <br />
                        <span>
                            price: $960.00
                        </span>
                    </div>
                    <div className="btn-wrapper item">
                        <button>Add To Cart</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home