import { Router } from "express"
import bookModel from "../models/bookModel.js"

let router = Router();


router.get("/getBook", async (req,res)=>{
    let data = await bookModel.find()
    return res.json({data})
})

router.post("/addBook", async (req,res)=>{
    let data = req.body;
    await bookModel.create(data);
    return res.json({
        "message":"Book Added"
    })
})

router.put("/updateBook/:id", async (req,res)=>{
    let {id} = req.params;
    let data = req.body;
    await bookModel.findByIdAndUpdate(id, data, {new:true})
    return res.json({
        message:"Book Updated Succesfully"
    })
})

router.delete("/deleteBook/:id", async (req,res)=>{
    let {id} = req.params;
    await bookModel.findByIdAndDelete(id)
    return res.json({
        massage:"Book Deleted"
    })
})


export default router;