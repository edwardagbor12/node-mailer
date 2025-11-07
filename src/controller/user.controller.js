const nodemailer = require("nodemailer");
require("dotenv").config();
const crypto = require("crypto");

const passworld = process.env.PASSWORLD;
const sending = process.env.RECIEVING_EMAIL;

const htmlTemplate = `
  <h1>Welcome to Nodemailer</h1>
  <p>Your verification token is: <b>{{token}}</b></p>
`;

// ✅ Create the transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "agboredward211@gmail.com",
    pass: passworld,
  },
});

// ✅ Send email and return the token
const sendMail = async (email) => {
  const token = crypto.randomBytes(5).toString("hex");

  try {
    const info = await transporter.sendMail({
      from: '"Edward" <agboredward211@gmail.com>',
      to: email || sending, // Use the provided email or fallback
      subject: "Your Verification Token",
      text: `Your verification token is: ${token}`,
      html: htmlTemplate.replace("{{token}}", token),
    });

    console.log("✅ Message sent:", info.messageId);

    // ✅ Return the token to use it in your middleware
    return token;

  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
};

module.exports =  sendMail ;
