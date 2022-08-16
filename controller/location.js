const Locations = require("../models/location");

// get location 
exports.getalllocations =(req,res)=>{
  Locations.find()
  .then((result) => {
    res.status(200).json({
      message: "location fetched sucessfully  ",
      data: result,
    });
  })
  .catch((error) => {
    res.status(500).json({
      message: "Internal error",
      error: error,
    });
  });
};


//getlocation by city name 
exports.getalllocationsbycity = (req, res) => {
  let posibility = { name: req.params.name };
  Locations.find(posibility)

    .then((result) => {
      res.status(200).json({
        message: "Restaurant fetched sucessfully by city-name ",
        data: result,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Internal error",
        error: error,
      });
    });
};