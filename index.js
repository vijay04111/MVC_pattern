let express= require('express');
let app=express()
let { mongodbConnection } = require('./connection/mongodbConnection')
const {logReqRes} = require('./middlewares')
let userRouter=require('./Routers/userRoutes')


// mongoDB Coonection
mongodbConnection("mongodb://127.0.0.1:27017/collage").then(()=>{
    console.log("connection is created");
}).catch((error)=>{
    console.log(error);
})


// Middleware
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(logReqRes("log.txt"))

app.use('/api/user',userRouter)



app.listen(2000,()=>{
    console.log("Server is runnin on port Number 2000");
    
})