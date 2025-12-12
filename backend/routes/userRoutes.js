import express from 'express'
//const express = require('express')

import {authUser,changeUserPassword,resetUserPassword,presentClientMessage,presentAdminMessage, getUserProfile, registerUser,updateUserProfile,updateUserNotes,getUsers, deleteUser,getUserById, updateUser,verifyUser} from '../controllers/userControllers.js'
//const {authUser,presentClientMessage,presentAdminMessage, getUserProfile, registerUser,updateUserProfile,updateUserNotes,getUsers, deleteUser,getUserById, updateUser,verifyUser} =require('../controllers/userControllers.js')

import {protect,admin} from '../Middleware/authMiddleware.js'
//const {protect,admin} = require('../Middleware/authMiddleware.js')

const router = express.Router()

//@Fetch all products
//@GET api/users/
//@Public access
//@this is good commenting syntax,leting others know the routes
router.route('/login').post(authUser)
router.route('/').post(registerUser).get(/*protect,admin,*/getUsers)
router.route('/changepassword').post(changeUserPassword)
router.route('/resetpassword').post(resetUserPassword)
router.route('/notes').put(protect,updateUserNotes)
router.route('/clientMessage').patch(presentClientMessage)
router.route('/adminMessage').patch(protect,admin,presentAdminMessage)
router.route('/verify').post(verifyUser)
router.route('/profile').get(protect, getUserProfile).put(protect,updateUserProfile)
//in the get route, protect is the middleware, thats how you implement middleware in this syntax, so smooth,no app.use)
router.route('/:id').delete(protect,admin,deleteUser).get(protect,admin,getUserById).put(protect,admin,updateUser)

//exports.router =router ;
export default router