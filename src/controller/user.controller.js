const nodemailer = require("nodemailer");
require("dotenv").config();
const passworld = process.env.PASSWORLD;
const jwtSecret = process.env.JWT_SECRET;
const sending= process.env.RECIEVING_EMAIL
const jwt = require("jsonwebtoken");

const html = `
  <h1>Welcome to Nodemailer</h1>
  <p>Your verification token is: <b>{{token}}</b></p>
`;

const generateToken = () => {
  return require("crypto").randomBytes(5).toString("hex");
};

const token = generateToken();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "agboredward211@gmail.com",
    pass: passworld,
  },
});

const sendMail = async () => {
  try {

    const info = await transporter.sendMail({
      from: '"Edward" ', 
      to: sending,                
      subject: "Hello ✔",
      text: `Your token is: ${token}`,             
      html: html.replace("{{token}}", token),       
    });

    console.log("✅ Message sent:", info.messageId);
  } catch (error) {
    console.error("❌ Error sending email:", error);
  }
};

module.exports = sendMail