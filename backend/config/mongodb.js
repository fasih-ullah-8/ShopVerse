import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Check if MONGODB_URI is provided
        if (!process.env.MONGODB_URI) {
            console.error("❌ MONGODB_URI is not defined in environment variables");
            console.error("   Please add MONGODB_URI to your .env file");
            return;
        }

        // Connection event listeners (set before connecting)
        mongoose.connection.on('connected', () => {
            console.log("✅ MongoDB Connected Successfully");
        })

        mongoose.connection.on('error', (err) => {
            console.error("❌ MongoDB Connection Error:", err.message);
        })

        mongoose.connection.on('disconnected', () => {
            console.warn("⚠️ MongoDB Disconnected");
        })

        // Connect to MongoDB
        console.log("🔄 Attempting to connect to MongoDB...");
        
        const mongoURI = `${process.env.MONGODB_URI}/e-commerce`;
        
        await mongoose.connect(mongoURI, {
            // Connection timeout settings
            serverSelectionTimeoutMS: 10000, // Timeout after 10s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
            connectTimeoutMS: 10000, // Connection timeout
            
            // SSL/TLS options for MongoDB Atlas
            tls: true,
            tlsAllowInvalidCertificates: false,
            tlsAllowInvalidHostnames: false,
            
            // Retry settings
            retryWrites: true,
            retryReads: true,
            
            // Additional options for better compatibility
            maxPoolSize: 10, // Maintain up to 10 socket connections
            minPoolSize: 1, // Maintain at least 1 socket connection
        });

    } catch (error) {
        console.error("\n❌ MongoDB Connection Failed!");
        console.error("   Error:", error.message);
        
        // Provide helpful error messages based on error type
        if (error.message.includes('IP') || error.message.includes('whitelist')) {
            console.error("\n📋 SOLUTION: IP Whitelist Issue");
            console.error("   1. Go to MongoDB Atlas Dashboard");
            console.error("   2. Navigate to: Network Access → IP Access List");
            console.error("   3. Click 'Add IP Address'");
            console.error("   4. Click 'Allow Access from Anywhere' (0.0.0.0/0) for testing");
            console.error("   5. Or add your current IP address");
            console.error("   6. Wait 1-2 minutes for changes to propagate\n");
        } else if (error.message.includes('authentication') || error.message.includes('bad auth')) {
            console.error("\n📋 SOLUTION: Authentication Issue");
            console.error("   1. Check your MongoDB Atlas connection string");
            console.error("   2. Verify username and password are correct");
            console.error("   3. Ensure database user has proper permissions");
            console.error("   4. Format: mongodb+srv://username:password@cluster.mongodb.net\n");
        } else if (error.message.includes('SSL') || error.message.includes('TLS')) {
            console.error("\n📋 SOLUTION: SSL/TLS Issue");
            console.error("   1. Ensure your connection string uses 'mongodb+srv://' (not 'mongodb://')");
            console.error("   2. Check your MongoDB Atlas cluster is running");
            console.error("   3. Verify network connectivity\n");
        } else {
            console.error("\n📋 GENERAL TROUBLESHOOTING:");
            console.error("   1. Verify MONGODB_URI in .env file is correct");
            console.error("   2. Check MongoDB Atlas cluster status");
            console.error("   3. Ensure database user exists and has permissions");
            console.error("   4. Check your internet connection\n");
        }
        
        // Don't throw - let the server start but log the error
        // The app will handle connection errors when trying to use the DB
    }
}

export default connectDB;