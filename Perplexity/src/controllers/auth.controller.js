import userModel from "../models/user.model.js";
// import { jwt } from "jsonwebtoken";
import { sendEmail } from "../services/mail.service.js";



export async function register(req, res) {
    const { username, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ email }, { username }]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User with this email or username is already exists",
            success: false,
            err: "User already exists"
        })
    }

    const user = await userModel.create({ email, username, password })

    await sendEmail({
        to: email,
        subject: "Welcome to Perplexity",
        html: `<h1>Welcome to <strong>Perplexity</strong></h1>
        <p>Hi ${username},</p>
        <p>Thank you for registering with us. We are excited to have you on board!</p>
        <p>Best regards,</p>
        <p>The Perplexity Team</p>`,
        text: `Hi ${username},\n\nThank you for registering with us. We are excited to have you on board!\n\nBest regards,\nThe Perplexity Team`
    })

    res.status(201).json({
        message: "User registered successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}