const fs = require("fs").promises
const path = require("path")

const uploadDirectory = path.join(__dirname, "..", "..", "uplodes")

const makeImage=async(req,res)=>{
    try {
        console.log(req.file)
        res.status(200).json({image:req.file.filename})
    } catch (error) {
        res.status(500).json({error:error.message})
    }}


    const showallImage=async(req,res)=>{
        try{
            const files = await fs.readdir(uploadDirectory, { withFileTypes: true })
            const images = files
                .filter((file) => file.isFile())
                .map((file) => ({
                    filename: file.name,
                    url: `/uploads/${encodeURIComponent(file.name)}`,
                }))

            res.status(200).json({ images })
        } catch (error) {
            if (error.code === "ENOENT") {
                return res.status(200).json({ images: [] })
            }

            res.status(500).json({ error: error.message })
        }
    }

    module.exports={makeImage,showallImage}