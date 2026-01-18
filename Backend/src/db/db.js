import mongoose from "mongoose";


const connectDB = async () => {
  try {
    const DB_NAME = "slpp1";
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URL}/${DB_NAME}`
    );
    console.log(
      `\n MONGODB connected !! DB HOST: ${connectionInstance.connection.host}`
    );
    
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default connectDB;
