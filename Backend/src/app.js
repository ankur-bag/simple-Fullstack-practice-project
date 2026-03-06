const express  = require('express')
const multer = require('multer')
const app = express()
const uploadFile = require("./services/storage.service")
const postModel =  require("./models/post.model")
app.use(express.json());
const upload = multer({storage : multer.memoryStorage()})
const cors = require("cors")

app.use(cors())
app.post("/create-post", upload.single("image"), async(req,res)=>
    {
        
        const result = await uploadFile(req.file.buffer)

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption 
        })

        return res.status(201).json({
            message : "POst created successfully",
            post
        })
        
})


app.get("/posts", async(req,res)=>{

    const posts = await postModel.find()

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })

})






module.exports = app