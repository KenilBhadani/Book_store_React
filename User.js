import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 3, trim: true },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true,   // ✅ store in lowercase
      trim: true         // ✅ remove extra spaces
    },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

// ✅ ensure index for unique email
userSchema.index({ email: 1 }, { unique: true });

export default mongoose.model("User", userSchema);
