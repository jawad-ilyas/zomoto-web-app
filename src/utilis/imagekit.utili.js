import fs from "fs";
import ImageKit from '@imagekit/nodejs';
import dotenv from "dotenv";
dotenv.config();

// Initialize ImageKit client
const imagekit = new ImageKit({
  publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,      // e.g. "public_xxxxx"
  privateKey: process.env.IMAGE_KIT_SECRET_KEY,    // e.g. "private_xxxxx"
  urlEndpoint: process.env.IMAGE_KIT_PUBLIC_URL,  // e.g. "https://ik.imagekit.io/your_id/"
});

// Function to upload file
const uploadOnImageKit = async (localFilePath) => {
  console.log("local file path ", localFilePath);
  if (!localFilePath) {
    console.log("No file path provided!");
    return null;
  }
  try {


    const response = await imagekit.files.upload({
      file: fs.createReadStream(localFilePath), // file from local path
      fileName: localFilePath.split("/").pop(), // use file name from path
      folder: "/zomoto-web-app", // optional: creates a folder in ImageKit
    });

    console.log("✅ Upload successful:", response.url);
    return response;
  } catch (error) {
    console.error("❌ Error uploading to ImageKit:", error.message);
    return null;
  }
};

export { uploadOnImageKit };
