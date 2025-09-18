import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";
import e from "express";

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

function extractText(resp) {
  try {
    if (resp?.response?.candidates?.[0]?.content?.parts?.[0]?.text) {
      return resp.response.candidates[0].content.parts[0].text;
    } 
    if (resp?.response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data) {
      return resp.response.candidates[0].content.parts[0].inlineData.data;
    } 
    if (resp?.response?.candidates?.[0]?.content?.text) {
      return resp.response.candidates[0].content.text;
    } 
    if (resp?.candidates?.[0]?.content?.parts?.[0]?.text) {
      return resp.candidates[0].content.parts[0].text;
    } 
    return JSON.stringify(resp);
  } catch (error) {
    return "";
  }
}

// GENERATE TEXT
app.post("/generate-text", async (req, res)=>{
  try {    
  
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
    reply: extractText(response),
  });
  } catch (error) {
    res.status(500).json({message:error.message});
  }
});

// GENERATE IMAGE
app.post("/generate-from-image", upload.single("image"), async (req, res)=>{
  try {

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
  const imageBase64 = req.file.buffer.toString("base64");
  
  if (!message) {
    res.status(400).json({message:"Message is empty"});    
    return;
  }

  const response = await ai.models.generateContent({
    contents: [
      { text: message},
      {inlineData: {mimeType: req.file.mimetype, data: imageBase64}}
    ],
    model: geminiModels.image,
  });

  res.status(200).json({
    reply: extractText(response),
  });
  } catch (error) {
    res.status(500).json({message:error.message});
  }
});

// GENERATE DOCUMENT
app.post("/generate-from-document", upload.single("document"), async (req, res)=>{
  try {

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
  const docBase64 = req.file.buffer.toString("base64");
  
  if (!message) {
    res.status(400).json({message:"Message is empty"});    
    return;
  }

  const response = await ai.models.generateContent({
    contents: [
      { text: message},
      {inlineData: {mimeType: req.file.mimetype, data: docBase64}}
    ],
    model: geminiModels.document,
  });

  res.status(200).json({
    reply: extractText(response),
  });
  } catch (error) {
    res.status(500).json({message:error.message});
  }
});

// GENERATE AUDIO
app.post("/generate-from-audio", upload.single("audio"), async (req, res)=>{
  try {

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
  const audioBase64 = req.file.buffer.toString("base64");
  
  if (!message) {
    res.status(400).json({message:"Message is empty"});    
    return;
  }

  const response = await ai.models.generateContent({
    contents: [
      { text: message},
      {inlineData: {mimeType: req.file.mimetype, data: audioBase64}}
    ],
    model: geminiModels.document,
  });

  res.status(200).json({
    reply: extractText(response),
  });
  } catch (error) {
    res.status(500).json({message:error.message});
  }
});


// init route
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port`, port);
});