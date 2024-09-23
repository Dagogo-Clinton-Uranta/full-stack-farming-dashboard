import mongoose from 'mongoose'
//const mongoose= require('mongoose')

const Schema = mongoose.Schema

const individualResponsesSchema = mongoose.Schema({
        responseNumber:{type: String ,required:true},
       
      }, {timestamps:true})


const responsesSchema =  mongoose.Schema({
   
       
       
       
       
        product:{type:String ,required:false },
        addiitonalComments:{type:String ,required:false },

        quantity:{type:Number ,required:false ,default:0},
        quality:{type:String ,required:false},
        //dateOfArrival : { type : Date, default: Date.now },
       dateOfArrival : { type : String,  required:true/*default: Date.now*/ },
        photo:{type:String ,required:false ,default:0},
        containerNumber:{type:String ,required:false },
        containerName:{type:String ,required:false },
        cost:{type:String ,required:false },


        containerId:{type:mongoose.Schema.Types.ObjectId,required:false, ref:'containers'},
        farmerId:{type:mongoose.Schema.Types.ObjectId,required:false, ref:'farmers'},
        farmerName:{type:String ,required:false },

        


},{timestamps:true /*you want a createdAt? you add timestamps:true*/})


const Responses = mongoose.model('Responsesdbs',responsesSchema)

/*the this Responses you export, you set a new instance
 of it anytime you want to save it to database
 N.B MongoDB uses mongoose ORM/ODM unlinke SQL databases cuz
 sql databases come with a structure that you put in through a GUI
 
 coming back a year later.. this statement is not exactly true
 
 SQL HAS ITS OWN ORM
 
 */

//exports.Responses = Responses
export default Responses