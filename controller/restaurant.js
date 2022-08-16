const Restaurants = require("../models/restaurant");

exports.getallrestaurants = (req, res) => {
  Restaurants.find()
    .then((result) => {
      res
        .status(200)
        .json({ message: "restaurant data fetched sucessfully", data: result });
    })
    .catch((error) => {
      res.status(500).json({ message: "error occered", error: error });
    });
};

// find restaurants by city name
exports.getallrestaurantbycity = (req, res) => {
  let criteria = { city: req.params.cName };

  Restaurants.find(criteria)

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

//get restaurant details

exports.getRestaurantsDetails = (req, res) => {
  let critera = { name: req.params.name };
  Restaurants.findOne(critera)
    .then((result) => {
      res.status(200).json({
        message: "Restaurant fetched sucessfully by city-name ",
        data: result,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Internal error",
        error: error
      });
    });
};

// All filter,Sort Methods are there
exports.getallRestaurantsbyFilter = (req, res) => {
  let filter = {};

  if (req.body.city_id) {
    filter.city = req.body.city_id;
  }

  if (req.body.cuisine && req.body.cuisine.length > 0) {
    filter["Cuisine.name"] = { $in: req.body.cuisine };
  }

  if (req.body.lcost !== "" && req.body.lcost == 0) {
    filter.cost = {
      $lte: req.body.hcost,
    };
  } else if (req.body.lcost && req.body.hcost) {
    filter.cost = {
      $lt: req.body.hcost,
      $gt: req.body.lcost,
    };
  }
  let sort = 1;
  // console.log(req.body.sort);

  if (req.body.sort) {
    sort = req.body.sort;
  }

  Restaurants.find(filter)
    .limit(2)
    .skip(2 * (req.params.pageNo - 1))
    .sort({ cost: sort })
    .then((result) => {
      Restaurants.find(filter).count((err, count) => {
        if (err) {
          console.log(err);
        } else
          res.status(200).json({
            message: "Restaurant fetched sucessfully by city-name ",
            data: result,
            totalRecords: count,
          });
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Internal error",
        error: error,
      });
    });
};
