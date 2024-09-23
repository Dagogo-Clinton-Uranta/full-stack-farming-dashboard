import express from 'express'
//const express= require('express')

import {getForms,getAllForms, /*getFormById,*/ createForm, getLastThreeForms, getFormById, deleteForm,updateForm/*,getTopForms,createFormsReview, updateFormstockCount,*/} from '../controllers/formControllers.js'
//const {getForms, getFormsById,deleteForms,createForms, updateForms,getTopForms,createFormsReview, updateFormstockCount}= require('../controllers/productControllers.js')

import {protect,admin} from '../Middleware/authMiddleware.js'
//const {protect,admin} = require('../Middleware/authMiddleware.js') 

const router = express.Router()
  
//@Fetch all products
//@GET api/products/
//@Public access
//@this is good commenting syntax,leting others know the routes
//router.route('/ordermade').put(/*protect,admin,*/updateFormstockCount)
router.route('/').get(getForms).post(/*protect,*/createForm)

router.route('/all').get(getAllForms)
router.route('/lastthree').get(getLastThreeForms)

//router.route('/byphone').get(getFormsByPhone)

//router.route('/:id/reviews').post(/*protect,*/createFormsReview)
//router.get('/top',getTopForms)

//TEMPORARILY DISABLING ALL ADMIN TOKENS

//@Fetch single product
//@GET api/products/:id
//@@Public access


router.route('/:id').get(getFormById).delete(/*protect,admin,*/deleteForm).put(/*protect,admin,*/updateForm)
                       /*the admin you commented out above is your defence against casual
                        users manually trying to edit a product, maybe make another middleware called merchant that grants
                        limited access,like if the 'merchant' middleware is on the route, 
                        both admins and merchants can access it 
                        */

//exports.router = router;
export default router