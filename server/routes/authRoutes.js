import express from 'express'
import { registerUser, loginUser } from '../controllers/authController.js'
import { protect } from "../middlewares/authMiddleware.js"

const router = express.Router();

router.post("/register", registerUser)
router.route('/login').post(loginUser)

export default router;