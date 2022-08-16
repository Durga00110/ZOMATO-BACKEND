const Razorpay = require('razorpay');
const shortid = require('shortid')
const Crypto = require('crypto');
const Transaction = require('../models/transaction')

//razorpay instance
const instance = new Razorpay({
    key_id: "rzp_test_K35mOxj44G7vZU",
    key_secret: "xBeyQnOnrhxIjJHHabamSj3a"
})



//create order id for payment gate way 
exports.createOrder = async (req, res) => {
    console.log("Payment initiated");
    const options = {
        amount : req.body.amount*100,
        currency : "INR",
        receipt : shortid.generate(),
        notes : {
             key1:"value3",
             key2 : "value2"
            }
    }
    try{
        const response = await instance.orders.create(options)
        console.log(response);
        res.json(response);
        
        }catch(error){
            console.log(error);
            
        }
    }

    //for saving transaction in database
    exports.saveTransaction=(req,res)=>{
        console.log("saving transaction")
        const generated_Signature =Crypto.createHmac('sha256',instance.key_secret);
        generated_Signature.update(req.body.razorpay_order_id+"|"+req.body.razorpay_payment_id)
        
        if(req.body.razorpay_signature==generated_Signature.digest('hex')){
            //save transaction to collection 
            console.log("creating transaction object")
            const transaction = new Transaction({
                transaction_id : req.body.razorpay_payment_id ,
                transaction_amount: req.body.razorpay_amount
            });
            transaction.save((err,save)=>{
                    if(err){
                        console.log(error);
                        return res.status(500).send("some error hasbenn occered")
                    }
                    console.log("saved to databse")
                    res.send({transaction:save.transaction})
            })
        }
    }