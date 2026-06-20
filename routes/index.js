var express = require('express');
var router = express.Router();
var RESULT = require('../modul/result')

/* GET home page. */



// CREATE KARVAA MATE --------------------------------------------------------------------
router.post('/create', async function(req,res, next){
  try{
    console.log(req.body);
    let data = await RESULT.create(req.body)
    res.status(201).json({
      status:"success",
      message:"create successfully",
      data:data
    })
  }catch(erorr){
    res.status(404).jason({
      status:"fail",
      message:erorr.message
    })
  }
})




// DELETE KARVAA MATE
router.delete('/delete', async function(req,res, next){
  try{
    let id = req.query.id
    console.log(id);
    let data = await RESULT.findByIdAndDelete(id)

    res.status(201).json({
      status:"success",
      message:"delet successfully",
      data:data
    })
  }catch(erorr){
    res.status(404).json({
      status:"fail",
      message:erorr.message
    })
  }
})





// UPDATE KARVA MATE 
router.patch('/update', async function(req,res, next){
  try{
    let data = await RESULT.findByIdAndUpdate(req.query.id,req.body)
    res.status(201).json({
      status:"successfully",
      message:"update successfully",
      data:data
    })
  }catch(erorr){
    res.status(404).json({
      status:"fail",
      message:erorr.message
    })
  }
});





// SHOW KARVA MATE 
router.get('/show', async function(req,res, next){
  try{
    let data = await RESULT.find()
    console.log(data)
    res.status(201).json({
      status:"successfully",
      message:"show successfully",
      data:data
    })
  }catch(erorr){
    res.status(404).json({
      status:"fail",
      message:erorr.message
    })
  }
});






// alll update

router.put('/updateall', async(req,res) => {
  try{
   const result = await RESULT.updateMany(
    {},
    {$set: req.body}
   );

    res.status(200).json({
      status:"success",
      message:"All records updateed successfully",
      updateCount:result.modifiedCount
    });
  }catch(erorr){
    res.status(404).json({
      status:"fail",
      message:erorr.message
    })
  }
});








// find one

router.get('/showone', async function(req,res, next){
  try{
    // let data = await PRODUCT.find({_id: req.qurey.id});
    let data = await RESULT.findById(req.query.id)

    // let data = await PRODUCT.findOne({_id: req.qurey.id});

    res.status(200).json({
      status:"success",
      message:"all contact found",
      data:data
    })
  }catch(erorr){
    res.status(404).json({
      status:"fail",
      message:erorr.message
    })
  }
});








module.exports = router;
