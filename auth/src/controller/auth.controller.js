import { Auth } from "../model/Auth.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { SERVER_CONFIG } from "../config/server.config.js";

export const signUp = async (req, res) => {
  const { email, password } = req.body;
  try {
    // Check for existing user
    const existingUser = await Auth.findOne({ email });
    if (existingUser) {
      console.log(`Sign-up attempt failed: User with email ${email} already exists`);
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Auth({ email, password: hashedPassword });
    await newUser.save();

    console.log(`User with email ${email} created successfully`);
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(`Sign-up error for email ${email}: ${error.message}`);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    // Find user
    const user = await Auth.findOne({ email });
    if (!user) {
      console.log(`Login attempt failed: User with email ${email} not found`);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log(`Login attempt failed: Invalid password for email ${email}`);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id,email:user.email }, SERVER_CONFIG.JWT_SECRET, { expiresIn: "1h" });
    //const refracehToken = jwt.sign({ id: user._id,email:user.email }, SERVER_CONFIG.REFRESH_JWT_SECRET, { expiresIn: "7d" });
    console.log(`User with email ${email} logged in successfully`);
    res.status(200).json({ message: "Login successful", token, userId: user._id, email: user.email });
  } catch (error) {
    console.error(`Login error for email ${email}: ${error.message}`);
    res.status(500).json({ message: "Internal server error" });
  }
};