let express=require('express')
const { getAlldata,getSingleData, postData, patchData, deleteData } = require('../controller/userHandel')
let router=express.Router()


// get all data
router.get('/',getAlldata)

// get single data
router.get('/:id',getSingleData)


// post data
router.post('/',postData)

// patch
router.patch('/:id',patchData)


// delete singl
router.delete('/:id',deleteData)

module.exports=router
