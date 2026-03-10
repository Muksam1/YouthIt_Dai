


# npm init -y

# npm i express
# npm i nodemon


import express from "express"
import dotenv


const app = express()


app.get("/",(req,res)=>{
    res.json({"message":"server started","status code":"200"})
})

app.listen(400,()=>{
    clg("server started at port 4000")
})
