import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { categorydb } from "./drizzle/index.js";
import { CategoryTable, ItemsTable } from "./drizzle/schema.js";

dotenv.config();

const app = express();
const PORT = 8080;

// Allows request from frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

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
        category: req.query.category, // 👈 attach category as metadata
      },
    });
    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    const itemUser = await categorydb
      .insert(ItemsTable)
      .values({
        ItemName: "Red T-Shirt",
        ItemURL: url,
        CategoryId: 1,
      })
      .returning({
        id: ItemsTable.ItemId,
      });
    res.json({ url });
  } catch (err) {
    console.error("Error generating presigned URL:", err);
    res.status(500).json({ error: "Failed to generate URL" });
  }
});
/*
async function catCategory() {
  // Insert
  await categorydb.insert(CategoryTable).values({
    CategoryName: "Shirt",
  });
  const user = await categorydb.select().from(CategoryTable).limit(1);
}

async function catItem() {
  const itemUser = await categorydb
    .insert(ItemsTable)
    .values({
      ItemName: "Red T-Shirt",
      ItemURL: "https://ron-img-stock.s3.ap-south-1.amazonaws.com/Lake.jpg",
      CategoryId: 1,
    })
    .returning({
      id: ItemsTable.ItemId,
    });
}

async function delTable() {
  await categorydb.delete(ItemsTable);
  await categorydb.delete(CategoryTable);
}
*/
// catCategory();
// catItem();
// delTable();

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
