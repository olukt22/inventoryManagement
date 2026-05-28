const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.createUser = async (req, res)=> {
    try{
        const {name, phone, email, password, role} = req.body;

    if(!name || !phone || !email || !password || !role){
        return res.status(400).json({message: "all fields are required"})
    }
    const UserExists = await User.findOne({email});

    if(UserExists){
        return res.status(400).json({message: "a user with this email already exists", email: UserExists})
    }
    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await user.Create({
        name,
        phone,
        email,
        password: hashPassword,
        role})
        
        return res.status(201).json({message: "user registered successfully", User:{
            id: newUser._id,
            name: newUser.name,
            phone: newUser.phone}
        })  
    }
    catch(error)
    {
        console.log("Error in CreateUser controller:", error)
        return res.status(500).json({message: "server error", error: error.message})
    }} 

exports.login = async(req, res)=>{
    try{
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: "incorrect email/password"})
        }

        const user = await User.findOne({email})
        if (!user){
            return res.status(401).json({message: "Invalid credentials"})
        }
        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(401).json({message: "Invalid credentials"})
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }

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

