const express = require('express');
require('dotenv').config();
const PORT = process.env.PORT
const userRoute = require("./router/user.route")

const app = express();

app.use(express.json());

const users=[
  {
name:"Edward",
  post:"Developer"
  },
  {
name:"Alice",
  post:"Designer"
  },
  
]
app.get('/post', (req, res) => {
  res.json(users);
})

app.post("/",userRoute)

app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);
})
