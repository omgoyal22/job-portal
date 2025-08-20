//const express=require('express')
//packages imports
import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import cors from 'cors';
import morgan from 'morgan';
//files imports
import connectDB from './config/db.js';
import testRoutes from './routes/testRoutes.js';
import authRoutes from './routes/authRoutes.js';
import errorMiddleware from './middlewares/errorMiddleware.js'
dotenv.config()

//mongofb connect
connectDB();

//rest object 
const app=express();

//middleware
app.use(express.json());
app.use(cors())
app.use(morgan("dev"))

//routes

app.use('/api/v1/test',testRoutes);
app.use('/api/v1/auth', authRoutes);

//validationn middleware
app.use(errorMiddleware);

// app.get('/',(req,res)=>{
//   res.send("<h1>welcome to job portal</h1>")

// })

const PORT= process.env.PORT||8080;


app.listen(8080,()=>{
    console.log(`node server running  in ${process.env.DEV_MODE}mode on port no ${PORT}`.bgCyan.white)
})