// require('dotenv').config({path: './env'})
import dotenv from "dotenv";
dotenv.config({
    path: './.env'
})
import connectDB from './db/index.js';
import { app } from './app.js';
connectDB()
.then(() => {
    const server = app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port: ${process.env.PORT}`);
    });
    server.on("error", (error) => {
        console.log("SERVER ERROR: ", error);
        process.exit(1);
    })
})
.catch((err) => {
    console.log("MONGODB connection failed !!! ", err);
})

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