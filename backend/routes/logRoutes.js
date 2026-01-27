import express from 'express'
//const express= require('express')

import {getLogs} from '../controllers/logControllers.js'

//const {protect,admin} = require('../Middleware/authMiddleware.js') 

const router = express.Router()
  
//@Fetch all logs
//@GET api/logs/
//@Public access
//@this is good commenting syntax,leting others know the routes
//router.route('/add').post(addNewLoan)

router.route('/').get(getLogs)


//exports.router = router;
export default router