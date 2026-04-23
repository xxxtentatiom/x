import mongoose from "mongoose";

export const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.URI);
        console.log('Bases de datos conectada');
    } catch (error) {
        throw error;
    }
}
