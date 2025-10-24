import mongoose from "mongoose";

async function connectdb(){
    await mongoose.connect('')
}

export default connectdb;