import UserServices from "../Services/UserServices.js"

const createUser = async (req, res) => {

    try {
        const { name, age } = req.body;

        if (!name || !age) {
            return res.status(400).json({ "message": "all field are required" })
        }

        const response = await UserServices.createUser(req.body)

        res.status(200).json({"message":"create sucessfully "})

    }catch(e){
         return res.status(500).json({ "message": e.message })
    }

  
}

const getAllUser = async (req,res) => {


    

    const response = await UserServices.getAllUser();

    res.status(200).json({message:"sucess", data:response })
}


const getByID = async (req,res) => {

const {id} = req.params;

     const response = await UserServices.getByID(id);

    res.status(200).json({message:"sucess", data:response })
}


const updateUser = async (id, data) => {

}

const deleteUser = async (id) => {

}


export default {
    createUser,
    getAllUser,
    getByID,
    updateUser,
    deleteUser
}