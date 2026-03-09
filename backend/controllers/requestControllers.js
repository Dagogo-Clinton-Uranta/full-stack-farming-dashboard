import Request from '../models/requestModel.js'
import Farmer from '../models/farmerModel.js'
import Deposit from '../models/depositModel.js'
import asyncHandler from 'express-async-handler'
//const Request = require('../models/requestModel.js')
//const asyncHandler = require('express-async-handler')
import mongoose from 'mongoose'
import RetailerFarmer from '../models/retailerFarmerModel.js'
import RetailerProduct from '../models/retailerProductModel.js'
import Retailer from '../models/retailerModel.js'
import Product from '../models/productModel.js'


import { v4 as uuidv4 } from 'uuid';
import Loan from '../models/loanModel.js'
//const mongoose = require('mongoose')

//@desc  Fetch all requests in pages
//@route GET /api/requests
//@access Public

const getRequests = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const pageSize = 10 //i recommend 4 per page,cuz of whats in the frontend
     const page = Number(req.query.pageNumber) || 1

 const vendorName = req.query.vendorName? req.query.vendorName:" "  //if your vendorName logic is messing up, come and change it to resemble that of keyword, with the empty object
let count;
let requests;

  const keyword = req.query.keyword ? {
   name: {
     $regex: req.query.keyword,
     $options:'i' // it means case insensitive 
   }
 
 }:{}
 
 // I am instructing my getRequests controller to tune it's search, based on if there's a vendor name or not 

//count = await Request.countDocuments(),
requests = await Request.find({containerName:req.query.containerName})/*.limit(pageSize).skip(pageSize *(page-1))*/

console.log("requests found is --->",requests)

//console.log("count of request docs is --->",count)



  res.json({requests/*,page,pages:Math.ceil(count/pageSize)*/})
})



//@desc  Fetch all requests in one go
//@route GET /api/requests/all
//@access Public

const getAllRequests = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const pageSize = 10 //i recommend 4 per page,cuz of whats in the frontend
     const page = Number(req.query.pageNumber) || 1

let count;
let requests;

 
 
 // I am instructing my getRequests controller to tune it's search, based on if there's a vendor name or not 

count = await Request.countDocuments(),
requests = await Request.find()/*.limit(pageSize).skip(pageSize *(page-1))*/ /**watch for if the requests fetching will slow the dbs */

/*console.log("requests is --->",requests)*/

console.log("count of request docs is --->",count)



  res.json({requests})
})


//@desc  Fetch all requests in one go
//@route GET /api/requests/all
//@access Public

const getAllRequestsForOneRetailer = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
 

let requests;

 
 
 // I am instructing my getRequests controller to tune it's search, based on if there's a vendor name or not 

 console.log("on the backend, retailer id gotten is --->",req.query.retailerId)

requests = await Request.find({retailer_id:new mongoose.Types.ObjectId(req.query.retailerId)})



console.log("request doc 1 for thiis agent is  is --->",requests)



  res.json({requests})
})



//@desc  Fetch all requests in one go
//@route GET /api/requests/all
//@access Public
//THIS FUNCTION IS CARRY OVER, IT DOESNT ACTUALLY WORK

const getAllRequestsForOneAgent = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const pageSize = 10 //i recommend 4 per page,cuz of whats in the frontend
     const page = Number(req.query.pageNumber) || 1

let count;
let requests;

 
 
 // I am instructing my getRequests controller to tune it's search, based on if there's a vendor name or not 

 console.log("agent user id gotten is --->",req.query.agentId)

count = await Request.countDocuments({agent_user_id:new mongoose.Types.ObjectId(req.query.agentId)}),
requests = await Request.find({agent_user_id:new mongoose.Types.ObjectId(req.query.agentId)})/*.limit(pageSize).skip(pageSize *(page-1))*/ /**watch for if the requests fetching will slow the dbs */

/*console.log("requests is --->",requests)*/

console.log("count of request docs is --->",count)


console.log("request doc 1 for thiis agent is  is --->",requests)



  res.json({requests,page,pages:Math.ceil(count/pageSize)})
})




//@desc  Fetch all requests in one go
//@route GET /api/requests/all
//@access Public

export const getLastThreeRequests = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
 
let requests;

requests = await Request.find().sort({ createdAt: -1 }).limit(3)
console.log(" last 3 requests is --->",requests)


  res.json({requests})
})

//@desc  Create a request
//@route POST /api/requests
//@access Private/Admin
const createRequest = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
   const request = new Request({
    form_id:new mongoose.Types.ObjectId(req.body.form_id),
     agent_user_id:req.body.agent_user_id,
     admin_user_id:new mongoose.Types.ObjectId(req.body.admin_user_id),
     last_updated_by:new mongoose.Types.ObjectId(req.body.last_updated_by),
     is_deleted:req.body.is_deleted,
     requestObject:req.body.requestObject,
    
   })

   const createdRequest = await request.save()

   //ACCOUNTING FOR ALL SORTS OF FARMER INTAKE FORM AND THEN ADDING FARMERS
   if(req.body.form_id === "65a59487c662a50026d882b4" ||
   req.body.form_id === "64943746c9bab60032545942"||
    req.body.form_id ==="65a7cf31682d210027cca007"){
    
      console.log("Deposits Farmers from backend-->")

      const farmer = new Farmer({
        form_id:new mongoose.Types.ObjectId(req.body.form_id),
         agent_user_id:req.body.agent_user_id,
         admin_user_id:new mongoose.Types.ObjectId(req.body.admin_user_id),
         last_updated_by:new mongoose.Types.ObjectId(req.body.last_updated_by),
         is_deleted:req.body.is_deleted,
         ...req.body.requestObject,
         OriginalRequestId: new mongoose.Types.ObjectId(createdRequest._id),
  
       }) 

      /* const createdFarmer =*/ await farmer.save()



      const retailerFarmer = new RetailerFarmer({
        form_id:new mongoose.Types.ObjectId(req.body.form_id),
         agent_user_id:req.body.agent_user_id,
         admin_user_id:new mongoose.Types.ObjectId(req.body.admin_user_id),
         last_updated_by:new mongoose.Types.ObjectId(req.body.last_updated_by),
         is_deleted:req.body.is_deleted,
         ...req.body.requestObject,
         OriginalRequestId: new mongoose.Types.ObjectId(createdRequest._id),
  
       }) 

      /* const createdFarmer =*/ await retailerFarmer.save()




   }


   if(req.body.form_id === "65d4db41b5cf4a0032dfd3fb" ||
   req.body.form_id === "65d4d727b5cf4a0032dfd3ec"
    ){
     console.log("Deposits Requests from backend-->",req.body)
      const deposit = new Deposit({
        form_id:new mongoose.Types.ObjectId(req.body.form_id),
         last_updated_by:new mongoose.Types.ObjectId(req.body.last_updated_by),
        
         agent_user_id:req.body.agent_user_id,
         admin_user_id:new mongoose.Types.ObjectId(req.body.admin_user_id),
         is_deleted:req.body.is_deleted,
         OriginalRequestId: new mongoose.Types.ObjectId(createdRequest._id),
        
         type_de_culture:req.body['Type de Culture']||req.body['Crop Type'] ,
         addiitonalComments:req.body['Notes ou Commentaires Supplémentaires']||req.body['Additional Notes or Comments'],
         quantit:req.body['Quantité']|| req.body['Quantity'],
         tat:req.body['Condition'] ||'bon',
         date_darrive : (req.body['Date d\'Arrivée'])||(req.body['Date of Arrival']) ,
         joindre_photo_1:req.body['Joindre Photo 1']||req.body['Joindre Photo 2']||req.body['Joindre Photo 3']||req.body['Attach Picture 1']||req.body['Attach Picture 2'] ||req.body['Attach Picture 3'] ,
         containerName:'Velingara',
         nom_de_lagriculteur:req.body['Nom de l\'Agriculteur']||req.body['Farmer Name']  ,


       }) 

      /* const createdFarmer =*/ await deposit.save()

    }

  
    //res.status(201).json(createdRequest)
    if(createdRequest){
    res.status(200).json({message:"success"})
    }else{
      res.status(200).json({message:"failure"})
    }
})



//@desc  update a request
//@route POST /api/requests/update
//@access Public
const updateRequest = asyncHandler(async (req,res)=>{
 


  res.header("Access-Control-Allow-Origin","*")
  const {fields} = req.body
 
  const objectId = new mongoose.Types.ObjectId(fields._id)
  let request= await Request.findById(objectId)
  console.log('BACKEND FOR UPDATING RESPONSES HAS BEEN REACHED--->',fields)
 // console.log('THE RESPONSE TO UPDATE HAS BEEN FOUND',request)
   if(request){
      request.requestObject = fields.requestObject
      request.agent_user_id = new mongoose.Types.ObjectId(fields.agent_user_id)
      request.agentName = fields.agentName
      request.form_id = new mongoose.Types.ObjectId(fields.form_id)
      request.formName = fields.formName
      
    //request.updatedAt --> give Joshua this one to do , to prove his understanding


      
   //console.log('THE RESPONSE TO UPDATE HAS BEEN FOUND',Request)
     /*const updatedRequest =*/ await request.save()
     res.status(200).json({message:"success"})
   }else{
    console.log('THE RESPONSE  FAILED TO UPDATE')
     //res.status(304)
    // throw new Error('Request not found')
     res.status(200).json({message:"failure"})
   }

})





//@desc  update request details
//@route POST /api/requests/updatedetails
//@access Public
const updateRequestDetails = asyncHandler(async (req,res)=>{
 

  res.header("Access-Control-Allow-Origin","*")
  //const {fields} = req.body
 
  const objectId = new mongoose.Types.ObjectId(req.body._id)
  let request= await Request.findById(objectId)
  console.log('BACKEND FOR UPDATING REQUEST DETAILS HAS BEEN REACHED--->',req.body)
  
 // console.log('THE RESPONSE TO UPDATE HAS BEEN FOUND',request)
   if(request){
   
     //we are only updating due date, status and updated at here
     
       request.paymentDueDate = req.body.paymentDueDate && req.body.paymentDueDate
       request.paymentTerms  = req.body.paymentTerms && req.body.paymentTerms
       request.status = req.body.status && req.body.status 
      
    request.updatedAt =  new Date().toISOString();

    if (request.status === "Approved" || request.status === "approved") {
      // ✅ Call approveRequest method here
    //  await approveRequest(req, res);
    }



    if (
      req.body.status === "Activated" ||
      req.body.status === "activated"
    ) {

   //CREATE A NEW LOAN IN THE LOANS TABLE - START
   
   let loanDueDate = new Date();
   loanDueDate.setDate(loanDueDate.getDate() + 90);
  
    //FIND THE CROP FROM ITS ID , GET THE HARVEST CYCLE, WHICH IS A STRING (E.G 30 DAYS), THEN CONVERT THE NUMBER OF DAYS AND ADD TO THE NEW DEW DATE
  if(req.body.cropRequestedId){
     
    const cropObjectId = new mongoose.Types.ObjectId(req.body.cropRequestedId)
    let cropProduct= await Product.findById(cropObjectId)
    console.log('BACKEND FOR UPDATING cropProduct DETAILS HAS BEEN REACHED--->',req.body)
    
    if (cropProduct && cropProduct.harvestcycle) {
      /**
       * harvestcycle examples:
       * "30 Days"
       * "60 days"
       * "90 DAYS"
       */
  
      // 🔹 Extract number from string
      const harvestCycleDays = parseInt(cropProduct.harvestcycle, 10);
  
      if (!isNaN(harvestCycleDays)) {
        loanDueDate = new Date();
        loanDueDate.setDate(loanDueDate.getDate() + harvestCycleDays);
      }
    }
  }


  



   const loans = new Loan({

     loanNumber:(uuidv4()).slice(0.6),
     totalAmount:request.amount||request.totalAmount,
     status:req.body.status && req.body.status,
     policyNumber:(uuidv4()).slice(0.6),
     farmerId:request.farmerId,
     paymentTerms:req.body.paymentTerms && req.body.paymentTerms,
     farmerName:req.body.farmerName && req.body.farmerName,
     paymentSchedule:req.body.paymentSchedule ?req.body.paymentSchedule:[],
     retailerId:new mongoose.Types.ObjectId(req.body.retailer_id),
     requestId:new mongoose.Types.ObjectId(req.body._id),
     productsForRequest:request.products,
     paymentDueDate:loanDueDate
   })



    await loans.save()

//ADDING A NEW LOAN TO THE LOANS TABLE  -END


      // Find retailer
      const retailerObjectId = new mongoose.Types.ObjectId(req.body.retailer_id);
      const retailerFound = await Retailer.findById(retailerObjectId); 
    
      if (retailerFound) {
        console.log("BASED ON REQUEST, RETAILER FOUND--->", retailerFound)
      
    
      // Extract numeric value from strings like "39,938", "N39,932", "₦39,932"
      const amountString = String(req.body.totalAmount || "");
      const extractedAmount = Number(
        amountString.replace(/[^0-9.]/g, "")
      );


      const currentDisbursed = Number(retailerFound.totalDisbursed || 0);
      const  newDisbursed = currentDisbursed + extractedAmount

      
    
      const currentBalance = Number(retailerFound.availableBalance || 0);
    
      // Subtract and prevent negative balance
      const newBalance = currentBalance - extractedAmount;
      retailerFound.availableBalance = newBalance /*< 0 ? 0 : newBalance*/;
      retailerFound.totalDisbursed = newDisbursed
      
      retailerFound.updatedAt = new Date();
    
      await retailerFound.save();
    }



     // Find retailer farmer
                // i use findOne because I assume theres only going to be one farmer with said farmerId
     const retailerFarmerFound = await RetailerFarmer.findOne({farmerId:req.body.farmerId && req.body.farmerId});

     if (retailerFarmerFound) {
       console.log("BASED ON EQUEST, RETAILER FARMER FOUND---->",retailerFarmerFound)
      
    
      // Extract numeric value from strings like "39,938", "N39,932", "₦39,932"
      const amountString = String(req.body.totalAmount || "");
      const extractedAmount = Number(
        amountString.replace(/[^0-9.]/g, "")
      );
    
      const currentBalance = Number(retailerFarmerFound.availableBalance || 0);
    
      // Subtract and prevent negative balance
      const newBalance = currentBalance + extractedAmount;
      retailerFarmerFound.availableBalance = newBalance < 0 ? 0 : newBalance;
    
      retailerFarmerFound.updatedAt = new Date();
    
      await retailerFarmerFound.save();
    }

    //UPDATING RETAILER PRODUCT QUANTITIES  - END

    const productsIdArray = req.body.products; 
    // products can be:
    // 1) [ "id1", "id2" ]
    // 2) [ { product: "id1" }, { product: "id2" } ]
    
    const quantitiesArray = req.body.quantities ? req.body.quantities : [];
    
    let productAndQuantitiesArray = [];
    
    // CASE 1: quantities array exists
    if (quantitiesArray.length > 0) {
      // assume quantitiesArray already contains objects like:
      // [{ productId, quantity }]
      productAndQuantitiesArray = quantitiesArray;
    } else {
      // CASE 2: quantities array does NOT exist
      // normalize products array into [{ productId, quantity }]
      productAndQuantitiesArray = productsIdArray.map(item => {
        // if item is an object, extract product id
        if (typeof item === "object" && item.product) {
          return {
            productId: item.product,
            quantity: 1
          };
        }
    
        // if item is a string (ObjectId)
        return {
          productId: item,
          quantity: 1
        };
      });
    }
    
    // update products
    for (const product of productAndQuantitiesArray) {
      const productObjectId = new mongoose.Types.ObjectId(product.productId);
      const productFound = await RetailerProduct.findById(productObjectId);
    
      if (productFound) {
        console.log(
          "BASED ON REQUEST, RETAILER PRODUCT WE ARE GOING TO UPDATE THE QUANTITY OF IS --->",
          productFound._id
        );
    
        const newQuantity =
          Number(productFound.quantity) - Number(product.quantity || 1);
    
        // prevent negative quantities
        productFound.quantity = Math.max(0, newQuantity);
        productFound.updatedAt = new Date();
    
        await productFound.save();
      }
    }

    //UPDATING RETAILER PRODUCT QUANTITIES  - END
    


    


    
    
  }




    //find the retailerFarmer and add to their balance - also find them in the farmers collection and add to their balance

      
   
     /*const updatedRequest =*/ await request.save()
     res.status(200).json({message:"success"})
   }else{
    console.log('THE RESPONSE  FAILED TO UPDATE')
     //res.status(304)
    // throw new Error('Request not found')
     res.status(200).json({message:"failure"})
   }

})






//@desc  payoff a request
//@route POST /api/requests/payoff
//@access Public
const payOffRequest = asyncHandler(async (req,res)=>{
 


  res.header("Access-Control-Allow-Origin","*")
  //console.log('BACKEND FOR PAYING OFF REQUESTS HAS BEEN REACHED--->',req.body)
  const fields = req.body

 
 
  const objectId = new mongoose.Types.ObjectId(fields.request_id)
  let request= await Request.findById(objectId)

  console.log('WHEN CLOSING OFF A REQUEST, WHAT IS REQ BODY--->',req.body)
  
 
  if (!request) {
    return res.status(404).json({ message: "Request not found" });
  }

  
   if(request){

    console.log('THE REQUEST TO PAYOFF HAS BEEN FOUND--->',request)

      // Find retailer TO ADD TO HIS BALANCE
      const retailerObjectId = new mongoose.Types.ObjectId(req.body.retailer_id);
      const retailerFound = await Retailer.findById(retailerObjectId); 
    
      if (retailerFound) {
        console.log("BASED ON REQUEST, RETAILER FOUND--->", retailerFound)
      
    
      // Extract numeric value from strings like "39,938", "N39,932", "₦39,932"
      const amountString = String(req.body.totalAmount || "");
      const extractedAmount = Number(
        amountString.replace(/[^0-9.]/g, "")
      );
    
      const currentBalance = Number(retailerFound.availableBalance || 0);

      const currentCollected = Number(retailerFound.totalCollected || 0);
      const currentProfit = Number(retailerFound.currentProfit || 0);
    
      // Subtract and prevent negative balance
      const newBalance = currentBalance + (extractedAmount);
      const  newCollected = currentCollected + extractedAmount

      retailerFound.availableBalance = newBalance /*< 0 ? 0 : newBalance;*/
      retailerFound.totalCollected = newCollected

     


      retailerFound.updatedAt = new Date();
      retailerFound.profit = currentProfit+ (extractedAmount*0.2)  //is this cumulative profit or just a one tim

      await retailerFound.save();
    }



     // Find retailer farmer TO SUBTRACT FROM HIS BALANCE
                // i use findOne because I assume theres only going to be one farmer with said farmerId
     const retailerFarmerFound = await RetailerFarmer.findOne({farmerId:req.body.farmerId && req.body.farmerId});

     if (retailerFarmerFound) {
       console.log("BASED ON EQUEST, RETAILER FARMER FOUND---->",retailerFarmerFound)
      
    
      // Extract numeric value from strings like "39,938", "N39,932", "₦39,932"
      const amountString = String(req.body.totalAmount || "");
      const extractedAmount = Number(
        amountString.replace(/[^0-9.]/g, "")
      );
    
      const currentBalance = Number(retailerFarmerFound.availableBalance || 0);
    
      // Subtract and prevent negative balance
      const newBalance = currentBalance - extractedAmount;
      retailerFarmerFound.availableBalance = newBalance < 0 ? 0 : newBalance;
    
      retailerFarmerFound.updatedAt = new Date();
    
      await retailerFarmerFound.save();
    }
 
    
    request.status = "Closed";
    request.markModified("status");
    
    if (!request.paymentsMade) {
      request.paymentsMade = [];
    }
    
    request.paymentsMade.push({ amount: fields.totalAmount });
    
    request.updatedAt = new Date();
    
    await request.save();
    
    res.status(200).json({ message: "success" });
   }else{
    console.log('THE REQUEST  FAILED TO UPDATE')
     //res.status(304)
    // throw new Error('Request not found')
     res.status(200).json({message:"failure"})
   }

})





//@desc  Fetch single request
//@route GET /api/requests/:id
//@access Public
const getRequestById = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const objectId = new mongoose.Types.ObjectId(req.params.requestId)
  const request = await Request.findById(objectId)
  console.log("ONE-REQUEST ___>>",objectId )
  if(request){res.json(request)}
  else{ 

    res.status(200).json([])
    //res.status(404) /*with the custom error handler, if you dont put a res.status, it'll be 500 by default, and you don't have to res.json anymore, it'll just be handled, if yo throw a new error ? please study error handlers */
   //throw new Error('Request not found')}
}

})



const getRequestByPhone = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const request= await Request.findOne({phone_number:req.query.phone})
  const requestAlt= await Request.findOne({phone:req.query.phone})

  console.log("the request with the phone number iss->",request)
  console.log("the request with the alternate phone number iss->",requestAlt)


if(request){
  res.json(request)
}
else if(requestAlt){
  res.json(requestAlt)
}else{
res.status(404) /*with the custom error handler, if you dont put a res.status, it'll be 500 by default, and you don't have to res.json anymore, it'll just be handled, if yo throw a new error ? please study error handlers */
  throw new Error('Request not found')
}

})



//@desc  Delete a request
//@route DELETE /api/requests/:id
//@access Private/Admin
const deleteRequest = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const objectId = new mongoose.Types.ObjectId(req.params.id)
  const request = await Request.findById(objectId)
  if(request){
    await request.remove()
    res.json({message:'Request removed'})
                                    }
   else{ res.status(404) /*with the custom error handler, if you dont put a res.status, it'll be 500 by default, and you don't have to res.json anymore, it'll just be handled, if yo throw a new error ? please study error handlers */
   throw new Error('Request not found')}
})





//@desc  update a request
//@route PUT /api/requests/:id
//@access Private/Admin
const updateRequestOld = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const {name,stageName,outsidePrice,agreedPrice,price,description,brand,image,size,countInStock,vendor,vendorId,vendorAddress, vendorAccountNumber} = req.body

  const objectId = new mongoose.Types.ObjectId(req.params.id)
  const request= await Request.findById(objectId)

   if(request){
      request.name = name
      request.stageName = stageName
      request.outsidePrice = outsidePrice
      request.agreedPrice = agreedPrice
      request.price  = (price*1).toFixed(2)
      request.description=description
      request.vendor= vendor
      request.vendorId= vendorId
      request.vendorAddress = vendorAddress
      request.vendorAccountNumber = vendorAccountNumber
      request.size = size
      request.brand = brand
      request.countInStock = countInStock
      request.image = image

     const updatedRequest = await request.save()
     res.status(201).json(updatedRequest)
   }else{
     res.status(404)
     throw new Error('Request not found')
   }

})


//@desc  update a requests' count in stock because an order was made
//@route PUT /api/requests/ordermade
//@access Public
const updateRequestStockCount = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const {requestIdArray,qtyArray} = req.body
    
  console.log(requestIdArray,qtyArray)

 for(let i= 0;i < requestIdArray.length;i++){
  const objectId = new mongoose.Types.ObjectId(requestIdArray[i])
  const request = await Request.findById(objectId)
  
   await Request.findOneAndUpdate({_id:objectId},{$set:{countInStock: request.countInStock-qtyArray[i] }}, { useFindAndModify: false})
  
     } 
   

})





//@desc  Create new review
//@route POST /api/requests/:id/review
//@access Private/Admin
const createRequestReview = asyncHandler(async (req,res)=>{
  res.header("Access-Control-Allow-Origin","*")
  const {rating,comment} = req.body
  console.log(req.body)
  console.log(req.user.name)
  
  const objectId = new mongoose.Types.ObjectId(req.params.id)
  const request= await Request.findById(objectId)

   if(request){
      const alreadyReviewed = request.reviews.find(r => r.user.toString() === req.user._id.toString())

      if(alreadyReviewed){
        res.status(400)
        throw new Error('Request already reviewed')}
         
        let numberRating 

        switch(rating){
          case'1': numberRating = 1
          break;
          case'2': numberRating = 2
          break;
          case'3': numberRating = 3
          break;
          case'4': numberRating = 4
          break;
          case'5': numberRating = 5
          default:5
        }

      const review ={
        name:req.user.name,
        comment,
        rating:Number(req.body.rating),
        user:req.user._id
      }

      request.reviews.push(review)
      request.numReviews = request.reviews.length
      const formingNewAverage = request.reviews.map((item) =>{item.rating})

      /*consider changing this check to not use == , but rather ===*/ 
      request.rating = formingNewAverage==false?Number(rating):Number(formingNewAverage.reduce((acc,item) =>{item + acc},0)/request.reviews.length)
      console.log(formingNewAverage)
      await request.save()

      res.status(201).json({message:'Review added'})

   }else{
     res.status(404)
     throw new Error('Request not found')
   }

})


//@desc  Get top rated requests
//@route GET /api/requests/top
//@access Public
const getTopRequests = asyncHandler(async (req,res)=>{
   res.header("Access-Control-Allow-Origin","*")
  const requests = await Request.find({}).sort({rating:-1}).limit(3)
  res.json(requests)
})


export {updateRequestDetails,payOffRequest,getRequests,getAllRequests,getAllRequestsForOneAgent,getAllRequestsForOneRetailer,getRequestByPhone, getRequestById,deleteRequest, createRequest, updateRequest, updateRequestStockCount, createRequestReview ,getTopRequests}
//exports.getRequests = getRequests
//exports.getRequestById = getRequestById
//exports.deleteRequest = deleteRequest
//exports.createRequest = createRequest
//exports.updateRequest = updateRequest
//exports.createRequestReview = createRequestReview
//exports.getTopRequests = getTopRequests