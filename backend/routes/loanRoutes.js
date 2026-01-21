import express from 'express'
//const express= require('express')

import {getLoans} from '../controllers/loanControllers.js'
//const {getProducts, getProductById,deleteProduct,createProduct, updateProduct,getTopProducts,createProductReview, updateProductStockCount}= require('../controllers/productControllers.js')


//const {protect,admin} = require('../Middleware/authMiddleware.js') 

const router = express.Router()
  
//@Fetch all products
//@GET api/products/
//@Public access
//@this is good commenting syntax,leting others know the routes
//router.route('/add').post(addNewLoan)

router.route('/').get(getLoans)


//exports.router = router;
export default router