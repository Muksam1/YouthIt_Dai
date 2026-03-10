import User from "../Models/Usermodel.js"

const createUser = async (data) => {
    try {

        const response = await User.create(data);

        return response;

    } catch (e) {
        throw new Error(e.message)
    }
}

const getAllUser = async () => {

    try {

        const response = await User.find();

        return response;

    } catch (e) {
        throw new Error(e.message)
    }
}


const getByID = async (id) => {
    try {

        const response = await User.findById(id)

        return response;

    } catch (e) {
        throw new Error(e.message)
    }
}


const updateUser = async (id, data) => {
    try {

        const response = await User.findByIdAndUpdate(id, data, { runValidators: true })

        return response;



    } catch (e) {
        throw new Error(e.message)
    }
}

const deleteUser = async (id) => {
    try {

        const response = await User.findByIdAndDelete(id)
        return response;

    } catch (e) {
        throw new Error(e.message)
    }
}


export default {
    createUser,
    getAllUser,
    getByID,
    updateUser,
    deleteUser
}