import mongoose from 'mongoose'
//const mongoose= require('mongoose')

const Schema = mongoose.Schema




const loanSchema =  mongoose.Schema({
   


       requestObject:{type: mongoose.Schema.Types.Mixed ,required:false },
        
      
        retailer_id:{type:mongoose.Schema.Types.ObjectId,required:false},
       retailer_farmer_id:{type:mongoose.Schema.Types.ObjectId,required:false},
      
        totalAmount:{type:String,required:false},
        status:{type:String,required:false},
       policyNumber:{type:String,required:false},
       loanNumber:{type:String,required:false},
       
      paymentTerms:{type:String,required:false},
      farmerName:{type:String,required:false},
      paymentDueDate : { type : Date, default: Date.now },
      farmerId: {type: String ,required:false},
      paymentsMade:{type:Array,required:false,default:[]}
      

      //name:{type:String,required:false},
      //invoice:{type:String,required:false},
      //location: {type: String,required:false},
      // products: { type: [mongoose.Schema.Types.Mixed], required: false },
      //productId: {type: mongoose.Schema.Types.ObjectId,required:false},
      //productName: {type: String,required:false},
      //quantity: {type: String,required:false},
      //phone_number: {type: String,required:false},
      //approvedDate : { type : Date, default: Date.now },
       //maturityDate : { type : Date, default: Date.now },

        
        
        
},{timestamps:true,strict:false /*you want a createdAt? you add timestamps:true*/})


const Loan = mongoose.model('Loans',loanSchema)


export default Loan