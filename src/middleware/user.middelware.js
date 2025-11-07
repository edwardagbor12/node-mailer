const User = require("../model/user");
const mailsender = require("../controller/user.controller")

const isValidEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

const emailValidtion = (req, res, next) => {
  const{email } = req.body;
  
  try {
    if (!email) {
      return res.status(402).json({ message: "please fill in the form" });
    }

    if (!isValidEmail(email)) {
     return res.status(409).json({ message: "please enter a valide e-mail" });
    }
res.status(200).json({ message: "e-mail sent successfully" });
    mailsender(email)
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

const valideToken = async(req,res,next)=>{
  const token = await mailsender(email);
  const {userToken} = req.body;
  try {
    if(token !== userToken){
      return res.status(40).json({message:"invalid token"})
    }
if(token === userToken){
  return res.status(200).json({message:"token verified successfully"})
}
    next();
    
  } catch  {
    res.status(500).json({message:"internal server error"})
  }
}




module.exports = emailValidtion;
