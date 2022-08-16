const express = require('express');
const router = express.Router();
const locationController = require('../controller/location')

//location
router.get('/',locationController.getalllocations)
router.get('/:name',locationController.getalllocationsbycity);

module.exports = router;