const mongoose = require("mongoose");
const locationSchema = new mongoose.Schema({
    
      name : {
        type : String,
        required : true
      },
      city_id :{
      type :  Number,
      required :  true 
      },
      location_id : {
          type : Number,
          required : true
      },
      Country_name : {
          type : String,
          required : true
      }
  
  })
  module.exports=mongoose.model("Locations",locationSchema,"location") 