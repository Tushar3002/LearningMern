import express from 'express'
const app=express()
import User from './models/Users.js'
import mongoose from 'mongoose'
import cors from "cors";

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/react_node_demo")
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));


app.get("/api/users",async(req,res)=>{
    const users = await User.find();
    res.json(users)
})

app.post("/api/users",async(req,res)=>{
    const user=new User(req.body)
    const saveUser=await user.save()
    res.json(saveUser)
})



const PORT=5000
app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT}`)
})










// ////////////////////////////EJS


// import express from "express";
// import mongoose from "mongoose";
// import User from "./models/Users.js";
// import path from "path";
// import { fileURLToPath } from "url";

// const app = express();

// // Required for __dirname with ES modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Middleware
// app.use(express.urlencoded({ extended: true })); // to parse form data
// app.use(express.json()); // to parse JSON

// // Set EJS as view engine
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// mongoose.connect("mongodb://127.0.0.1:27017/react_node_demo")
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log(err));


// // Show all users
// app.get("/", async (req, res) => {
//   const users = await User.find();
//   res.render("index", { users }); // send users to EJS template
// });

// // Add new user (from form)
// app.post("/add-user", async (req, res) => {
//   const { name, age } = req.body;
//   if (!name) {
//     return res.send("Name is required!");
//   }
//   const user = new User({ name, age });
//   await user.save();
//   res.redirect("/"); // reload page to show updated list
// });

// // Start server
// app.listen(5000, () => console.log("Server running on port 5000"));
