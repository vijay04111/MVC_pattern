let User=require('../Module/UserModel')
const router = require('../Routers/userRoutes')

async function getAlldata(req,res)
{
   let result=await User.find({})
   return res.status(200).json(result)
}
    
// get sing data

async function getSingleData(req,res) {
  let id= req.params.id
 let result= await User.findById(id)   
   return res.status(200).json(result)
}


// post data
async function postData(req,res) {
   let body=req.body
    
   let result = await User.create({
      username:body.username,
      password:body.password
   
      })
      return res.status(200).json(result)
}



// patch method

async function patchData(req,res)
{
  let body= req.body
  let id= req.params.id
 let result=await User.findByIdAndUpdate(id,{
   ...body
  })

  return res.status(200).json({status:"data patched",upadte:result})
}


// delete data

async function deleteData(req,res)
{
  let id= req.params.id
   let reult= await User.findByIdAndDelete(id)

   return res.status(200).json({status:"data deleted",data:id})
}
module.exports={getAlldata,getSingleData,postData,patchData,deleteData}
