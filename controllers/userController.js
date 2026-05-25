const userModel = require("../models/userModel");
const User = require("../models/userModel");

exports.CreateUser = async (req, res)=> {
    try{
        const {name, phoneNumber, email, password} = req.body;

    if(!name || !phoneNumber || !email || !password){
        return res.status(400).json({message: "all fields are required"})
    }
    const UserExists = await User.findOne({email});

    if(UserExists){
        return res.status(400).json({message: "a user with this email exists", email: UserExists})
    }

    const newUser = await User.Create({
        name,
        phoneNumber,
        email,
        password})

        return res.status(201).json({message: "user registered successfully", User:{
            id: newUser._id,
            name: newUser.name,
            phoneNumber: newUser.phoneNumber,
            password: newUser.password}
           
        })  
    }
    catch(error)
    {
        console.log("Error in CreateUser controller:", error)
        return res.status(500).json({message: "server error", error: error.message})
    }
} 

exports.getUsers = async(req, res)=>{
    try{
        const allUsers = await User.find().select("-password");

    return res.status(200).json({message: "users retrieved successfully", users: allUsers})
    
    }
    catch(error)
    {
        console.log("Error in getUsers controller:", error)
        return res.status(500).json({message:"server error", error: error.message})
    }
}

exports.getUserById = async(req, res) =>{
    try{
        const {id} = req.params
        const foundUser = await User.findById(req.params).select("-password");
        if (!foundUser){
            return res.status(400).json({message: "all fields are required", User: foundUser})
        }   return res.status(200).json({message: "user id found successfully"})
    }
    catch(error)
    {
        console.log("error in getUserController", error)
        if (error.kind === "ObjectId") {
        return res.status(400).json({ message: "Invalid User ID format supplied for update" });
    }
        return res.status(500).json({message: "server error", error: error.message})
    }
}

exports.UpdateUser = async(req, res) =>{
    try{
        const {id} = req.params
        const updatedUser = req.body

        if(!updatedUser){
            return res.status(400).json({message: "User not found"})
        }
        const UserId = await User.findByIdandUpdate(req.params, req.body)
        return res.status(200).json({message: "user updated successfully", user: UserId})
    }
    catch(error)
    {
        console.log("error in getUserController", error)

        if(error.kind==="ObjectId"){
            return res.status(400).json("Invalid User ID supplied for update")
        }
    }
}