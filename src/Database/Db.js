import mongoose from "mongoose";

const connectDb = async()=>{
    try{

        const DB_URL = process.env.DB_URL

        if(!DB_URL){
            console.log("DB URL failed to pass")
        }

        await mongoose.connect(DB_URL);
       
       console.log('DB connected sucessfully')

    }catch(e){
        console.log('db failed to start', e.message)
        process.exit(1)
    }
}

export default connectDb;