const signupTemplateCopy = require("../models/register");

// Post register
exports.PostCreateRegister =  (req,res)=>{
    const signedUpUser = new signupTemplateCopy({
        fullname:req.body.fullname,
        email:req.body.email,
        phone:req.body.phone,
        password:req.body.password,
        conformPassword:req.body.conformPassword
    })
    signedUpUser.save()
    .then(data=>res.json(data))
    .catch(error=>console.log(error))
}

//Get register
exports.PostLoginRegister = async (req,res)=>{
    try { 
      const email = req.body.email;
      const password = req.body.password;
      const usermail =  await signupTemplateCopy.findOne({email:email});
     
    // console.log("password : ",usermail.password)
    // console.log(usermail.password == password)

    if(usermail.password == password){
        res.status(200).send("Email and password is matched sucessfully!!")
    }else{
        res.status(400).send("error-email and password is incorrect")
    }
      } catch (error){
        res.status(400).send("invalid email")
    }
    
}

//get login data api
// exports.Getlogindata =(req,res)=>{
//     signupTemplateCopy.find()
//     .then((result) => {
//       res.status(200).json({
//         message: "location fetched sucessfully  ",
//         data: result,
//       });
//     })
//     .catch((error) => {
//       res.status(500).json({
//         message: "Internal error",
//         error: error,
//       });
//     });
//   };