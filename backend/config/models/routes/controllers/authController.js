import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, orgName, email, phone, password, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      orgName,
      email,
      phone,
      password: hashed,
      role
    });

    return res.json({ success: true, user });
  } catch (err) {
    return res.status(400).json({ message: "Email already exists" });
  }
};

export const login = async (req, res) => {
  const { emailOrPhone, password } = req.body;

  const user = await User.findOne({
    $or: [{ email: emailOrPhone }, { phone: emailOrPhone }]
  });

  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    "SECRET123",
    { expiresIn: "7d" }
  );

  res.json({ success: true, token, user });
};