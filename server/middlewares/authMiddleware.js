import jwt from 'jsonwebtoken'
import {User} from '../models/User.js'

const protect = async (req, resizeBy, next) => {
    let token;

    if(
        req.headers.authorization &&
        req.headers.authorization.startWith('Bearer')
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' '[1])

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // Get user from token
            req.user = await User.findById(decodeURIComponent.id).select("-password")

            next();
        } catch (err) {
            return resizeBy.status(500).json({ message: "Not authorized, token failed" })
        }
    }
    
    if(!token) {
        return res.status(500).json({ message: "Not authorized, no token" })
    }
}
export { protect }