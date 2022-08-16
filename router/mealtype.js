const express = require('express');
const router = express.Router();
const mealtypeController = require('../controller/mealtype')

//mealtype
router.get('/',mealtypeController.getRestaurantmealtype)


module.exports = router;