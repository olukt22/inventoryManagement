const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// @desc    Register a new user
// @route   POST /api/createUser
exports.createUser = async (req, res) => {
    try {
        // Destructure incoming body fields data (Matching your Schema keys)
        const { name, phone, email, password, role } = req.body;

        // 1. Validation Check
        if (!name || !phone || !email || !password || !role) {
            return res.status(400).json({ message: "all fields are required" });
        }

        // 2. Check if user already exists
        const UserExists = await User.findOne({ email });
        if (UserExists) {
            return res.status(400).json({
                message: "a user with this email already exists",
                email: UserExists
            });
        }

        // 3. Hash password securely string
        const hashPassword = await bcrypt.hash(password, 10);

        const userRole = role === "admin" ? "salesperson" : role; // Ensure role is either 'admin' or 'user'

        // 4. FIX: Lowercase .create handles the Postman crash!
        const newUser = await User.create({
            name,
            phone,           // Maps directly to your Schema key
            email,
            password: hashPassword, // Save the secure hashed string!
            role
        });

        // 5. Clean Success Response
        return res.status(201).json({
            message: "user registered successfully",
            User: {
                id: newUser._id,
                name: newUser.name,
                phone: newUser.phone
            }
        });

    } catch (error) {
        console.log("Error in CreateUser controller:", error);
        return res.status(500).json({ message: "server error", error: error.message });
    }
};
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Validation check
        if (!email || !password) {
            return res.status(400).json({ message: "incorrect email/password" });
        }

        // 2. Find user in database
        const userLogin = await User.findOne({ email });
        
        // 🟢 FIX 1: Turn this into a guard against non-existent users
        if (!userLogin) { 
            return res.status(400).json({ message: "Invalid credentials" }); 
        }

        // 3. Verify security password match string
        const isMatch = await bcrypt.compare(password, userLogin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // 4. Encrypt JSON Web Token payload properties
        const token = jwt.sign(
            { id: userLogin._id, role: userLogin.role || "user" },
            process.env.JWT_SECRET || "fallback_secret_key",
            { expiresIn: "1d" }
        );

        // 5. Clean Success Response
        return res.status(200).json({
            message: "user login successfully",
            token,
            user: { // 🟢 FIX 2: Changed "use" to "user"
                _id: userLogin._id,
                email: userLogin.email
            }
        });

    } catch (error) {
        console.log("error in login controller", error);
        return res.status(500).json({ message: "server error" });
    }
};