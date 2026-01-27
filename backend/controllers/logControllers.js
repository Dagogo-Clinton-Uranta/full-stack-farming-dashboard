import Product from '../models/productModel.js'
import User from '../models/userModel.js'
import RetailerProduct from '../models/retailerProductModel.js'
import Retailer from '../models/retailerModel.js'
import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'
import { v4 as uuidv4 } from 'uuid';

import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import Log from '../models/logModel.js'

//const Product = require('../models/productModel.js')
//const asyncHandler = require('express-async-handler')
//const mongoose = require('mongoose')


const getLogs = asyncHandler(async (req, res) => {
  res.header("Access-Control-Allow-Origin","*")
  const logs = await Log.find()
  
  res.json(logs)
})





export {getLogs}
//exports.getProducts = getProducts
//exports.getProductById = getProductById
//exports.deleteProduct = deleteProduct
//exports.createProduct = createProduct
//exports.updateProduct = updateProduct
//exports.createProductReview = createProductReview
//exports.getTopProducts = getTopProducts