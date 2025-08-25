import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {type: String},
  email: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: { type: String },
  role: {
    type: String,
    enum: ["user", "admin"], // only two roles
    default: "user"
  }
});

const User = mongoose.model("User", userSchema);
export default User;
