const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.CreateUser = async (req, res)=> {
    try{
        const {name, phoneNumber, email, password} = req.body;

    if(!name || !phoneNumber || !email || !password){
        return res.status(400).json({message: "all fields are required"})
    }
    const UserExists = await User.findOne({email});

    if(UserExists){
        return res.status(400).json({message: "a user with this email already exists", email: UserExists})
    }
    const hashPassword = await bcrypt.hash(password, 30)

    const newUser = await User.Create({
        name,
        phoneNumber,
        email,
        password})

        return res.status(201).json({message: "user registered successfully", User:{
            id: newUser._id,
            name: newUser.name,
            phoneNumber: newUser.phoneNumber}
        })  
    }
    catch(error)
    {
        console.log("Error in CreateUser controller:", error)
        return res.status(500).json({message: "server error", error: error.message})
    }
} 

exports.login = async(req, res)=>{
    try{
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: "incorrect email/password"})
        }

        const userLogin = await User.findOne({email})
        if (!userLogin){
            return res.status(400).json({message: "Invalid credentials"})
        }
        const isMatch = await bcrypt.compare(password, userLogin.password)

        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"})
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
        process.env.JWT_SECRET,
        { expiresIn: "1d"}

        );
        res.status(200).json({message:
             "login successfully", token, user: {
            _id: userLogin._id, email: userLogin.email}
        });
    }
    catch(error)
    {
        console.log("error in login controller", error)
    
        res.status(500).json({message: "server error"});
    }}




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
        const {id} = req.params;
        const foundUser = await User.findById(id).select("-password");

        if (!foundUser){
            return res.status(404).json({message: "User not found"})
        }  
         return res.status(200).json({message: "user id found successfully", user: foundUser})
    }
    catch(error)
    {
        console.log("error in getUserController", error)
        if (error.kind === "ObjectId") {
        return res.status(400).json({ message: "Invalid User ID format"});
    }
        return res.status(500).json({message: "server error", error: error.message})
    }
}

exports.UpdateUser = async(req, res) =>{
    try{
        const {id} = req.params
        const {name, phoneNumber} = req.body

        if(!name || !phoneNumber){
            return res.status(400).json({message: "please provide a name and phoneNumber to update"})
        }
        const updatedUser = await User.findByIdAndUpdate(id, {name, phoneNumber},
            {new: true}.select("-password"))
        if (!updatedUse){
            return res.status(404).json({message: "user not found for update"})
        }
        return res.status(200).json({message: "user updated successfully", user: updatedUse});}

    catch(error)
    {
        console.log("error in getUserController", error)

        if(error.kind==="ObjectId"){
            return res.status(400).json("Invalid User ID supplied for update");}
        
            return res.status(500).json({message: "server error", error: error.message})
    }
}

exports.deleteUser = async(req, res) =>{
    try{
        const {id} = req.params
        const deletedUser = await User.findByIdAndDelete(id)

        if (!deletedUser){
            return res.status(401).json({message: "user details not availablle"})
        }
            return res.status(200).json({message: "user details successfully deleted", User:{
            id: deletedUser._id,
            name: deletedUser.name,
            phoneNumber: deletedUser.phoneNumber,
            password: deletedUser.password}})
    }
    catch(error)
    {
        console.log("error in getUserController", error)
        if(error.kind==="ObjectId"){
            return res.status(400).json({message: "Invalid ID format"})
        }
        return res.status(500).json({message: "server error", error: error.message})
    }
}   