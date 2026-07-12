const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize"); // Op is for operators like $or

async function registerUser(req, res) {
  try {
    const { name, email, password, phone, role = "Client", location = "Global" } = req.body;

    // Mongoose:  userModel.findOne({ $or: [{ phone }, { email }] })
    // Sequelize: User.findOne({ where: { [Op.or]: [...] } })
    const isUserAlreadyExists = await User.findOne({
      where: {
        [Op.or]: [
          { email },
          ...(phone ? [{ phone }] : []),  // only search phone if provided
        ],
      },
    });

    if (isUserAlreadyExists) {
      return res.status(409).json({
        message: "user already exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    // Mongoose:  userModel.create({ ... })
    // Sequelize: User.create({ ... })  — exactly the same!
    const user = await User.create({
      name,
      email,
      phone,
      password: hash,
      role,
      location,
    });

    const token = jwt.sign(
      {
        id: user.id,       // was user._id with MongoDB
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });
    res.status(201).json({
      message: "User Registered Successfully.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        location: user.location,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: err.message,
    });
  }
}

async function loginUser(req, res) {
  try {
    const { email, phone, password } = req.body;

    // Mongoose:  userModel.findOne({ $or: [{ phone }, { email }] })
    // Sequelize: User.findOne({ where: { [Op.or]: [...] } })
    const user = await User.findOne({
      where: {
        [Op.or]: [
          ...(email ? [{ email }] : []),
          ...(phone ? [{ phone }] : []),
        ],
      },
    });

    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user.id,       // was user._id with MongoDB
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        location: user.location,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Unauthorized" });
  }
}

async function logoutUser(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  res.status(200).json({
    message: "User logged out successfully",
  });
}

module.exports = { registerUser, loginUser, logoutUser };