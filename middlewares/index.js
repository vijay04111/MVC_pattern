
const fs = require('fs')
function logReqRes(fileName){
    return (req,res,next)=>{
    fs.writeFile(fileName , `\n ${Date.now()} : ${req.ip} `,(err,data)=>{
        next();
    } )
}
}

module.exports = {
    logReqRes
}