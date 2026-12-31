import { connect } from "react-redux";
import Home from "../components/home";
import { addToCart, removeToCart } from '../Services/Actions/Action';

const mapStateTooProps = state => ({
    cardData: state.cardItems.cardData
});

const mapDispathchToProps = dispatch => ({
    addToCartHandler: data => dispatch(addToCart(data)),
    removeToCartHandler: data => dispatch(removeToCart(data))
});

export default connect(
    mapStateTooProps,
    mapDispathchToProps
)(Home);