import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const client = new OpenAI({
  api_key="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"
});

app.post("/api/ai", async (req,res)=>{
  const r = await client.chat.completions.create({
    model:"gpt-4o-mini",
    messages:[{role:"user", content:req.body.text}]
  });

  res.json(r.choices[0].message);
});

app.listen(3000);