import express from "express"
import dotenv from "dotenv"
import connectDb from "./Database/Db.js";
import router from "./Routes/User.Route.js";

const app = express();
dotenv.config()

const PORT = process.env.PORT || 5000;

app.get("/", async (req, res) => {

    const data = {
        "status code": "200",
        "message": "server started",
        "name": "prajwal"
    }

    res.json(data)

})


app.use("/api/users", router);



connectDb()


app.listen(PORT, () => {
    console.log(`server started at port ${PORT} `)
})





