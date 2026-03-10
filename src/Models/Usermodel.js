import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    id: {
        type: Number,
        require: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        require: true,
    },
    roles: {
        type: String,
        enum: ["ADMIN", "USER"],
        default:"USER"
    },
    profilePic: {
        type: String
    },

}, {
    timestamps: true
})


const User = mongoose.model("User", userSchema)


export default User;


