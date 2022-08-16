const express = require('express');
const router = express.Router();
const menuController = require('../controller/menu')

//menu
router.get('/:rName',menuController.getMenuByRestaurant)


module.exports = router;