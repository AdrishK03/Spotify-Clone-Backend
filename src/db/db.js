import dotenv from "dotenv";
import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

const connectDB = async()=>{
    try{
    dotenv.config();
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    const conn = mongoose.connection;
    console.log(`MongoDB connected successfully!! \n           
        DB HOST : ${conn.host} \n            DB NAME : ${conn.name} \n`);   
    } catch (error) {
    console.error("Database Connection Error : ", error);
    process.exit(1); // ensure process exits on fatal DB connection error
    }
}

export default connectDB;