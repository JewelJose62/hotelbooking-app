import mongoose from "mongoose";

const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now },
});

const NewsLetter = mongoose.model("Newsletter", newsletterSchema);
export default NewsLetter;
