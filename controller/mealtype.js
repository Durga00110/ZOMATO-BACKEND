const Mealtypes = require("../models/Mealtype");


//get mealtype
exports.getRestaurantmealtype = (req, res) => {
    Mealtypes.find()
     .then((response) => {
       res.status(200).json({
         message: "Mealtype featched sucessfully",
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
 