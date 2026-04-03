import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        // const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
        // console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`)
        await mongoose.connect(process.env.MONGODB_URI, {})
        console.log(`MongoDB connected`)
    } catch (err) {
        console.log("MongoDB connection error", err)
        process.exit(1)
    }
}

export default connectDB;