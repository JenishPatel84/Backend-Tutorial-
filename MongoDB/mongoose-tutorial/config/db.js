import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/studentDB");
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection error : ", error);
    }
};

export default connectDB;