const express = require('express');
const bodyparser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors')
const dotenv =require('dotenv')

//define routes in-respective of there locations
const restaurantroutes = require('./router/restaurant');
const locationroutes=require('./router/location')
const mealtyperoutes=require('./router/mealtype')
const menuroutes=require('./router/menu')
const paymentroutes = require('./router/payment')
const registerroutes=require('./router/register')


//create http server
const app= express();
//it is used here to connect with database!!("i write code in (.env) file")
dotenv.config()

//port 
const PORT = process.env.PORT || 8000


//connection of Mangoose
mongoose.connect(process.env.DATABASE_ACCESS, ()=>{
    console.log("mongoose is connected || Database is connected")
},
error =>{
    console.log(error);
})


// middle-ware(inbuild) 
app.use(bodyparser.json());
app.use(cors())

//middleware(urls)
app.use('/restaurant',restaurantroutes);
app.use('/location',locationroutes) 
app.use('/mealtype',mealtyperoutes)
app.use('/menu',menuroutes)
app.use('/pay',paymentroutes)
app.use('/register',registerroutes)



//listening to port
app.listen(PORT,()=>{
    console.log(`Listening to port : ${PORT}`);
    
});
