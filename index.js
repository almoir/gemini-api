import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({});

// init model AI
const geminiModels = {
  text: "gemini-2.5-flash-lite",
  image: "gemini-2.5-flash",
  audio: "gemini-2.5-flash",
  document: "gemini-2.5-flash-lite",
};

// init back-end/server
app.use(cors());
app.use(express.json());

// init route
app.post("/generate-text", async (req, res)=>{
  // handle request
  const { body } = req;

  // guard clause
  if (!body) {
    res.status(400).json({message:"Empty Payload"});
    return;
  }
  
  if (typeof body !== "object") {
    res.status(400).json({message:"Payload type not supported"});    
    return;
  }
  
  const { message } = body;
  
  if (!message || typeof message !== "string") {
    res.status(400).json({message:"Message type not supported"});    
    return;
  }

  const response = await ai.models.generateContent({
    contents: message,
    model: geminiModels.text,
  });

  res.status(200).json({
    reply:response.text,
  });
});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// await main();

// 
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port`, port);
});