


require('dotenv').config()


const path = require('path');
const express = require('express');
const cookieparser = require("cookie-parser")
const userRoute = require("./Routes/user")
const blogRoute = require("./Routes/blog")
const Blog = require("./Models/blog");


const app = express();
const PORT = process.env.PORT ||  8000;




const mongoose = require("mongoose");
const { checkForAuthenticationCookie } = require('./Middlewares/authentication');
//mongodb+srv://blogapp:123@cluster0.5xzxf88.mongodb.net/blog-app
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));






  
app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

// app.use(express.json()); 

app.use(express.urlencoded({ extended: false }));
app.use(cookieparser())
app.use(checkForAuthenticationCookie("token"))
app.use(express.static(path.resolve("./public")))



app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});


app.use("/user",userRoute)
app.use("/blog",blogRoute)

app.listen(PORT,()=> console.log(`Server is Running ${PORT}`))
