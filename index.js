const express = require('express');
require('dotenv').config();
const PORT = process.env.PORT
const userRoute = require("./router/user.route")

const app = express();

app.use(express.json());



app.use("/send",userRoute);

app.use("varify",userRoute);

app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);
})
