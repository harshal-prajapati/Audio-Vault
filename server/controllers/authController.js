import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

// Helper: Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

const registerUser = async (req, res) => {
    const { fullname, email, password } = req.body

    try {
        if (!fullname || !email || !password) {
            return res.status(400).json({ message: "Please fill all fields" })
        }

        // Check if user exists
        const userExists = await User.findOne({ email })
        if (userExists) {
            return res.status(400).json({ message: "User already exists" })
        }

        // Create user
        const user = await User.create({ fullname, email, password })

        if (user) {
            res.status(201).json({
                message: "User registered successfully",
                token: generateToken(user._id)
            })
        } else {
            res.status(400).json({ message: "Invalid user data" })
        }
    } catch (err) {
        console.log("REGISTER ERROR:", err);
        res.status(500).json({ message: err.message });
    }
}

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email }).select("+password")

        if (user && (await user.matchPassword(password))) {
            res.json({
                message: "Login Successful",
                user: {
                    id: user._id,
                    fullname: user.fullname,
                    email: user.email,
                    role: user.role
                },
                token: generateToken(user._id)
            })
        } else {
            res.status(402).json({ message: "Invalid credentials" })
        }
    } catch (err) {
        console.log("LOGIN ERROR:", err);
        res.status(500).json({ message: err.message });
    }
}

export { registerUser, loginUser }