import mongoose from "mongoose";


export const Connection = async () => {
    const URL = process.env.MOGODB_URL;

    try {
        await mongoose.connect(URL);
        console.log ('Database connected successfully!!!');
    } catch (error) {
        console.log(URL);
        console.log(error)
        console.log ('Error while connecting with the database', error.message);
    }
}

export default Connection;