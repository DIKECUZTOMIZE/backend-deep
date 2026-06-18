import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    picture: {
      type: String,
      default: "",
    },

    roles: {
      type: String,
      enum: ["ADMIN", "SUPER_ADMIN"],
      default: "SUPER_ADMIN",
    },
  },

  {
    timestamps: true,
  },
);

const UserModel = model("User", userSchema);

export default UserModel;
