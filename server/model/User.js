import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String
    },
    isAdmin: {
        type: Boolean
    }
})
const User = new mongoose.model("User", userSchema)
export default User;