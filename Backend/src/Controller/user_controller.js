const UserModel = require("../Model/user_model");
const bcrypt = require("bcrypt");

// // Register User Controller
// module.exports.Signup = async (req, res) => {
//   try {
//     const { fullName, email, password } = req.body;
//     console.log(req.body);

//     // Check if user already exists
//     const existingUser = await UserModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Hash password with bcrypt
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(password, saltRounds);

//     // Create new user
//     const newUser = await UserModel.create({
//       fullName,
//       email,
//       password: hashedPassword,
//     });

//     return res.status(201).json({
//       message: "User registered successfully",
//       user: {
//         id: newUser._id,
//         fullName: newUser.fullName,
//         email: newUser.email,
//       },
//     });
//   } catch (error) {
//     console.error("Register Error:", error);
//     return res.status(500).json({ message: "Something went wrong" });
//   }
// };



// Register User Controller
module.exports.Signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password with bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = await UserModel.create({
      fullName,
      email,
      password: hashedPassword,
    });

    // 👇 yaha login ke jaise hi response bhejenge
    return res.status(201).json({
      message: "Signup successful ✅",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};




module.exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await UserModel.findOne({ email });
    console.log(user)
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password 1" });
    }
    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log(isPasswordValid)
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password 2" });
    }
    return res.status(200).json({
      message: "Login successful 3",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Something went wrong 5" });
  }
};


    



