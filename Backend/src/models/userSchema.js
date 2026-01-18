import mongoose, { Schema } from "mongoose";
import Jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userModelSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  bioID: {
    type: String,
    index: true,
  },
  dob: {
    type: Date,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },

  accessToken: {
    type: String,
  },
  petitionsCreated: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Petition",
    },
  ],
  petitionsSigned: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Petition",
    },
  ],
});

// Reference: YouTube Video - ChaiaurCode: https://www.youtube.com/watch?v=7fjOw8ApZ1I&ab_channel=ChaiaurCode


userModelSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 8);
  next();
});

userModelSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

userModelSchema.methods.generateAccessToken = function () {
  return Jwt.sign(
    {
      _id: this._id,
      email: this.email,
      fullName: this.fullName,
      bioID: this.bioID,
      role: this.role,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
};

const User = mongoose.model("User", userModelSchema);

export default User;
