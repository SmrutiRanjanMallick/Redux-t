import React from "react";
import {connect} from "react-redux"
import Header from "../components/Header.jsx";


const mapStateTooProps= state=>({
cardData:state.cardItems
})
const mapDispathchToProps=dispatch=>({

})


export default connect(mapStateTooProps,mapDispathchToProps)(Header);

//expoer default Home;