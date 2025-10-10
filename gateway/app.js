const express = require('express')
const expressProxy = require('express-http-proxy')
const cluster=require("cluster");
const os=require("os");
const process=require("process");
const limiter=require("express-rate-limit");
const mongo=require("express-mongo-sanitize");
const helmet=require("helmet");
const {filterXSS}=require("xss");
const hpp =require("hpp");
const cors=require("cors");
if(cluster.isPrimary){
    const numCpus=os.cpus.length;
    for(let i=0;i<numCpus;i++){
        cluster.fork();
    }
    cluster.on("exit",(worker)=>{
        console.log(`worker ${worker.process.pid} died`)
        cluster.fork();
    })
}
else{

const app = express()
const apilimiter=limiter({
    windowMs: 15*60*1000,
    max: 100,
    message: "Too many requests from this IP, please try again after 15 minutes"
})

// secure app by setting various HTTP headers
app.use(helmet());
// enable CORS
app.use(cors());
// between 15 minutes, each IP can be making 100 requests
app.use(apilimiter);
// remove malicious mongo operators
app.use(mongo());
// prevent xss attacks and malicius code HTML and javascript code
app.use((req,res,next)=>{
    if(req.body){
        for(const key in req.body){
           if(typeof req.body[key] === "string") req.body[key]=filterXSS(req.body[key])
        }
    }
    if(req.query){
        for(const key in req.query){
           if(typeof req.query[key] === "string") req.query[key]=filterXSS(req.query[key])
        }
    }
    next();
});
// prevent http param pollution
app.use(hpp());





app.use((req,res,next)=>{
    console.log(`Request received at ${new Date().toISOString()} for ${req.url} by process ID: ${process.pid}`);
    next();
})

app.use('/user', expressProxy('http://localhost:3001'))
app.use('/captain', expressProxy('http://localhost:3002'))
app.use('/ride', expressProxy('http://localhost:3003'))


app.listen(3000, () => {
    console.log('Gateway server listening on port 3000 Process ID:', process.pid);
})

}