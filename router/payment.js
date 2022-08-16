const express = require('express');
const router = express.Router();
const paymentController = require('../controller/payment')

//payment

router.post('/',paymentController.createOrder);
router.post('/save',paymentController.saveTransaction)

module.exports = router;