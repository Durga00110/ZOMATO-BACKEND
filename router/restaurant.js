const express = require('express');
const router = express.Router();
const restaurantController = require('../controller/restaurant')



//restaurants (ok)
router.get('/',restaurantController.getallrestaurants)
router.get('/:cName',restaurantController.getallrestaurantbycity);
router.get('/details/:name',restaurantController.getRestaurantsDetails)
router.post('/filter/:pageNo',restaurantController.getallRestaurantsbyFilter);


module.exports = router;
