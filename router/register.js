const express = require('express');
const router = express.Router();
const registerController = require('../controller/register')



//register
router.post('/signup',registerController.PostCreateRegister)
router.post('/login',registerController.PostLoginRegister)
// router.get('/loginName',registerController.Getlogindata)

module.exports = router;
