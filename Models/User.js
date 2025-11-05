import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  jobTitle: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  img: {
    type: String,
    required: false,
  },
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  interviews: [interviewSchema],
  Score: {
    type: Number,
    default: 80,
  },
});

export const User = mongoose.model("User", userSchema);
export const Interview = mongoose.model("Interview", interviewSchema);
