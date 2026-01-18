import dotenv from "dotenv";
import connectDB from "./src/db/db.js";
import app from "./src/app.js";
import User from "./src/models/userSchema.js";
import BioId from "./src/models/bioidSchema.js";
import { initialData } from "./src/constant.js";

dotenv.config({
  path: "./env",
});

const initializeBioIdData = async () => {
  try {
    const count = await BioId.countDocuments();
    if (count === 0) {
      console.log("Initializing bioid collection with default data.");

      await BioId.insertMany(initialData);
      console.log("Bioid collection initialized successfully.");
    } else {
      console.log("Bioid collection already exists. Skipping initialization.");
    }
  } catch (error) {
    console.error("Error initializing bioid collection:", error);
  }
};

connectDB()
  .then(async () => {
    const adminEmail = "admin@petition.parliament.sr";

    try {
      const existingAdmin = await User.findOne({ email: adminEmail });
      if (!existingAdmin) {
        const adminUser = new User({
          fullName: "Admin",
          email: adminEmail,
          password: "2025%shangrila",
          role: "admin",
        });

        await adminUser.save();
        console.log("Admin user created successfully!");
      } else {
        console.log("Admin user already exists!");
      }
    } catch (error) {
      console.error("Error while creating admin user:", error);
    }

    await initializeBioIdData();

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port ${process.env.PORT}`);
    });
  })
  .catch((error) => console.log("MONGO CONNECTION FAILED!!", error));
