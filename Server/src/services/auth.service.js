const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

const registerUser = async (userData) => {
    const { displayName, email, password } = userData;

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Debug: Before saving
    console.log("----- REGISTRATION DEBUG -----");
    console.log("Registration password length:", password.length);

    console.log(
        "Hash verification before saving:",
        await bcrypt.compare(password, hashedPassword)
    );

    const user = await User.create({
        displayName,
        email: normalizedEmail,
        password: hashedPassword,
        role: "reader"
    });

    // Retrieve the saved user from MongoDB
    const savedUser = await User.findById(user._id)
        .select("+password");

    console.log("Registered user ID:", String(user._id));

    console.log(
        "Stored hash unchanged:",
        savedUser.password === hashedPassword
    );

    console.log(
        "Hash verification after saving:",
        await bcrypt.compare(password, savedUser.password)
    );

    return {
        id: user._id,
        displayName: user.displayName,
        email: user.email,
        role: user.role
    };
};

const loginUser = async (userData) => {
    const { email, password } = userData;

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    }).select("+password");

    console.log("----- LOGIN DEBUG -----");
    console.log("User found:", !!user);

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    console.log("Login user ID:", String(user._id));
    console.log("Stored password exists:", !!user.password);
    console.log("Login password length:", password.length);
    console.log("Stored hash length:", user.password?.length);

    const isPasswordMatch = await bcrypt.compare(
        password,
        user.password
    );

    console.log("Password matched:", isPasswordMatch);

    if (!isPasswordMatch) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user._id);

    return {
        token,
        user: {
            id: user._id,
            displayName: user.displayName,
            email: user.email,
            role: user.role
        }
    };
};

module.exports = { registerUser, loginUser };