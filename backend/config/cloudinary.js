import {v2 as cloudinary } from "cloudinary"

const connectCloudinary = () => {
    try {
        // Validate environment variables
        const cloudName = process.env.CLOUDINARY_NAME;
        const apiKey = process.env.CLOUDINARY_API_KEY;
        const apiSecret = process.env.CLOUDINARY_SECRET_KEY;

        if (!cloudName || !apiKey || !apiSecret) {
            console.warn("⚠️ Cloudinary credentials not fully configured. Image uploads will fail.");
            console.warn("   Required: CLOUDINARY_NAME, CLOUDINARY_API_KEY, CLOUDINARY_SECRET_KEY");
            return;
        }

        // Configure Cloudinary
        cloudinary.config({
            cloud_name: cloudName,
            api_key: apiKey,
            api_secret: apiSecret
        })

        // Test configuration by checking if cloud_name is set
        if (cloudinary.config().cloud_name) {
            console.log("✅ Cloudinary Configured Successfully");
        } else {
            console.warn("⚠️ Cloudinary configuration may be incomplete");
        }

    } catch (error) {
        console.error("❌ Cloudinary Configuration Failed:", error.message);
        // Don't throw - let the server start, but image uploads will fail
    }
}

export default connectCloudinary;