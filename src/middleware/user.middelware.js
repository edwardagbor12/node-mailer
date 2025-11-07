const User = require("../model/user");
const mailsender = require("../controller/user.controller")

const isValidEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

const emailValidtion = (req, res, next) => {
  const email = req.body;
  console.log(`email:${email}`);
  
  const error = [];
  try {
    if (!email) {
      return error.push({ message: "please fill in the form" });
    }

    if (!isValidEmail) {
      return error.push({ message: "pleas enter a valide email" });
    }

    mailsender
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

module.exports = emailValidtion
