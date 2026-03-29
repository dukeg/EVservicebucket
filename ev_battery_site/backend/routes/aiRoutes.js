
const router = require("express").Router();
const OpenAI = require("openai");
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/ai-recommend", async (req,res)=>{
  const {vehicle} = req.body;
  const response = await openai.chat.completions.create({
    model:"gpt-4o-mini",
    messages:[{role:"user",content:`Suggest EV battery for ${vehicle}`}]
  });
  res.json({result:response.choices[0].message.content});
});

module.exports = router;
