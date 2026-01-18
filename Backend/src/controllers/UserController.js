import User from "../models/userSchema.js";
import BioId from "../models/bioidSchema.js";

// Reference: YouTube Video - ChaiaurCode: https://www.youtube.com/watch?v=7fjOw8ApZ1I&ab_channel=ChaiaurCode


export const registerUser = async (req, res) => {
  console.log(req.body);

  const { email, bioID } = req.body;

  try {
    const userPresent = await User.findOne({ email });

    if (userPresent) {
      const error = new Error("User already exists");
      error.statusCode = 409;
      throw error;
    }

    let code = bioID;
    const bioIDUsed = await BioId.findOne({ code });

    
    // if null make it true
    if (!bioIDUsed) {
      const error = new Error("BioId Not Found Enter Valid BioId");
      error.statusCode = 404;
      throw error;
    }
    // not null and false if not used
    if (bioIDUsed.used) {
      const error = new Error("BioId Used By Other User");
      error.statusCode = 409;
      throw error;
    }

    if (!userPresent && !bioIDUsed.used) {
      const newUser = await User.create(req.body);

      const createdUser = await User.findById(newUser._id).select("-password");

      if (!createdUser) {
        const error = new Error("User not Created");
        error.statusCode = 500;
        throw error;
      } else {
        const bioIDUsed = await BioId.findOneAndUpdate(
          { code },
          { used: true },
          { new: true }
        );
      }

      return res.status(201).json(createdUser);
    }
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "An unknown error occurred";
    res.status(statusCode).json({ message: message });
  }
};

export const checkLoggedUser = async (req, res) => {
 
  const { email, password } = req.body;

  try {
    const userPresent = await User.findOne({ email });

    // console.log(userPresent)

    // user not found
    if (!userPresent) {
      const error = new Error("User does not have account");
      error.statusCode = 404;
      throw error;
    }

    const checkPass = await userPresent.isPasswordCorrect(password);

    // console.log(checkPass)

    if (!checkPass) {
      const error = new Error("Wrong Credentials");
      error.statusCode = 401;
      throw error;
    }

    const token = await generateAccessTokenWithID(userPresent._id);

    const loggedUser = await User.findById(userPresent._id).select("-password");

    return res.status(200).cookie("accessToken", token).json(loggedUser);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "An unknown error occurred";
    res.status(statusCode).json({ message: message });
  }
};

const generateAccessTokenWithID = async (userId) => {
  try {
    const currentUser = await User.findById(userId);

    const accessToken = await currentUser.generateAccessToken();

    currentUser.accessToken = accessToken;

    await currentUser.save({ validateBeforeSave: false });

    return accessToken;
  } catch (error) {
    error = new Error("Token Not Generated");
    error.statusCode = 500;
    throw error;
  }
};
