import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const db = await mongoose.connect(
            process.env.MONGODB_URL
        );

        console.log("Database is connected");

        // Print host(s)
        console.log("Host:", db.connection.host);      // For single host
        console.log("Hosts:", db.connection.hosts);    // For replica set (array)
        console.log("Port:", db.connection.port);
        console.log("Name:", db.connection.name);

    } catch (error) {
        console.log("Error connecting to database:", error);
    }
};

export { connectDb };
