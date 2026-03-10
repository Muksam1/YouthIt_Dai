import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true,
        default:"title"
    },
    description:{
        type:String
    },
    CreatedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

const Todo = mongoose.model("Todo",todoSchema)

export default Todo
