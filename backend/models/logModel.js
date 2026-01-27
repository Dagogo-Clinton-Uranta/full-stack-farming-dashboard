import mongoose from 'mongoose'
//const mongoose= require('mongoose')

const Schema = mongoose.Schema




const logSchema =  mongoose.Schema({
   

       name:{type:String,required:false},
       email:{type:String,required:false},
      phoneNumber:{type:String,required:false},
      logId:{type:String,required:false},
      agentId:{type:String,required:false},
      retailerId:{type:String,required:false},
      logType: {type: String ,required:false},
      
     
        
},{timestamps:true,strict:false /*you want a createdAt? you add timestamps:true*/})


const Log = mongoose.model('Logs',logSchema)


export default Log