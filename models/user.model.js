import { Schema, model } from "mongoose";

let userSchema = new Schema({
    name:{
        type:String,
        maxLength : [30]
    },
    email:{
        type:String
    },
    password:{
        type:String,
        unque: true,
    }
},{
    timestamps : true
})

let newUser = new model("User", userSchema);

export default newUser;