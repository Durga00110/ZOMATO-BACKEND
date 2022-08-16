
const Menu = require("../models/menu");

exports.getMenuByRestaurant = (req, res) => {
    let filter ={
      restaurantName : req.params.rName
    }

    Menu.find(filter)
     .then((response) => {
       res.status(200).json({
         message: "Menu featched sucessfully",
         data: response,
       });
     })
     .catch((error) => {
       res.status(500).json({
         message: "Internal error",
         error: error,
       });
     });
 }
 