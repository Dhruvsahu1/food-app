const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodPartner.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  const { fullName, email, password } = req.body;
  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User already exists",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });
  const token = await jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );
  res.cookie("token", token);
  res.status(201).json({
    message: "User registerd Successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}
async function loginUser(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );
  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in Successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}
function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out successfully",
  });
}
async function registerFoodPartner(req, res) {
  const { name, email, password } = req.body;
  const isAccountAlreadyExist = await foodPartnerModel.findOne({ email });
  if (isAccountAlreadyExist) {
    return res.status(400).json({
      message: "Food partner Account already Exist please login",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const foodPartner = await foodPartnerModel.create({
    name,
    email,
    password: hashedPassword,
  });
  const token = await jwt.sign(
    {
      id: foodPartner._id,
    },
    process.env.JWT_SECRET
  );
  res.cookie("token", token);
  return res.status(201).json({
    message: "Food Partner Account Created",
    foodPartner: {
      _id: foodPartner._id,
      email: foodPartner.email,
      name: foodPartner.name,
    },
  });
}
async function loginFoodPartner(req, res) {
  const { email, password } = req.body;
  const foodPartner = await foodPartnerModel.findOne({ email });
  if (!foodPartner) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  const isPasswordValid = await bcrypt.compare(password,foodPartner.password)
  if(!isPasswordValid){
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  const token = await jwt.sign({
    id:foodPartner._id,
  },process.env.JWT_SECRET)

  res.cookie("token",token)
  return res.status(200).json({
    message:"food Partner logged in Successfully",
    foodPartner:{
        _id:foodPartner._id,
        email:foodPartner.email,
        name:foodPartner.name
    }
  })
}
function logoutFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"Food Partner loggedOut Successfully"
    })
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
};
