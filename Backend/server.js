import express from "express";
import cors from "cors";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 8080;

// Allows request from frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

const s3 = new S3Client({
    region: "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

app.get("/get-presigned-url", async (req, res) => {
    try {
        const fileName = req.query.fileName;
        const contentType = req.query.contentType;

        const command = new PutObjectCommand({
            Bucket: "ron-img-stock",
            Key: fileName,
            ContentType: contentType,
            Metadata: {
                category: req.query.category // 👈 attach category as metadata
            }
        });

        const url = await getSignedUrl(s3, command, { expiresIn: 60 });
        res.json({ url });
    } catch (err) {
        console.error("Error generating presigned URL:", err);
        res.status(500).json({ error: "Failed to generate URL" });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
