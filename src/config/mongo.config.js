import mongoose from "mongoose";

const MONGO_URI = "mongodb://localhost:27017/taller";

const dbConnection = async () => {
  try {
    await mongoose.connect(MONGO_URI, {});
    console.log("Base de datos conectada correctamente");
  } catch (error) {
    console.error("Error al iniciar la base de datos");
  }
};

export default dbConnection;
