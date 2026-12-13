// require('dotenv').config({path: './env'})
import dotenv from "dotenv";
dotenv.config({
    path: './.env'
})
import connectDB from './db/index.js';
connectDB();

/*
// approach 1 to connect DB
import express from "express"
const app = express()
(async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        app.on("error", (error) => {
            console.log("ERROR: ", error);
            throw error
        })
    }catch(error){
        console.log("Error: ", error)
        throw err
    }
})()
*/