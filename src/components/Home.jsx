
import React from "react";

function Home(props) {

    console.warn("props", props);

    return (
        <>
            <div>

                <h2>Home Component</h2>

                <div className="cart-wrapper">

                    <div className="img-wrapper item">
                        <img
                            src="https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/494833075/0/LE3BZQikfr-5JTkeGmsaP-Apple-iPhone-18-Pro-Max-Glacier-494833075-i-1.jpg"
                            alt="iPhone"
                        />
                    </div>

                    <div className="text-wrapper item">
                        <span>IPhone 18 Pro</span>
                        <br />
                        <span>Price: $960.00</span>
                    </div>

                    <div className="btn-wrapper item">

                        <button
                            className="add-btn"
                            onClick={() => props.addToCartHandler({
                                price: 960,
                                name: 'IPhone 18 Pro'
                            })}
                        >
                            Add To Cart
                        </button>

                        <button
                            className="remove-btn"
                            onClick={() => props.removeToCartHandler({
                                price: 960,
                                name: 'IPhone 18 Pro'
                            })}
                        >
                            Remove To Cart
                        </button>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Home;
