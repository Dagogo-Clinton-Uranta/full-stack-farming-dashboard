import mongoose from 'mongoose'
import bcrypt from  'bcryptjs'
//const mongoose= require('mongoose')
//const bcrypt= require('bcryptjs')

const Schema = mongoose.Schema
//the use of "Schema" on it's own below is simply the use of the constant above, i later changed it to bypass this constant
const userSchema =  mongoose.Schema({


        email:{type:String, required:false},
        phone:{type:String, required:false},
        is_active:{type:String, required:false},
        passWord:{type:String, required:false},
        password:{type:String, required:false},
        role:{type:String, required:false},


},{timestamps:true,strict:false })

userSchema.methods.matchPassword = async function(enteredPassword){
  return true//await bcrypt.compare(enteredPassword,this.password)
}

//userSchema.pre('save', async function(next){
//   if(!this.isModified('password')){
//     next()  //.isModified is part of mongoose ? what do they traditionally use it for ? this pre is mongooses middleware though
//   }
//
//  const salt = await bcrypt.genSalt(10)
//  this.password = await bcrypt.hash(this.password,salt)
//})


//userSchema.pre("save", async function (next) {
//  if (!this.isModified("passWord")) {
//    return next();
//  }
//
//  const salt = await bcrypt.genSalt(12);
//  this.passWord = await bcrypt.hash(this.passWord, salt);
//
//  next();
//});

const User = mongoose.model('Userdbs',userSchema)

/*the this User you export, you set a new instance
 of it anytime you want to save it to database
 N.B MongoDB uses mongoose ORM unlinke SQL databases cuz
 sql databases come with a structure that you put in through a GUI*/

//exports.User = User
export default User