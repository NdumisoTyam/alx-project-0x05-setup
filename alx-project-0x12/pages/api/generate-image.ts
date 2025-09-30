import { HEIGHT, WIDTH } from "@/constants";
import { RequestProps } from "@/interfaces";
import type { NextApiRequest, NextApiResponse } from "next";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const gptApiKey = process.env.NEXT_PUBLIC_GPT_API_KEY;
  const gptUrl = "https://chatgpt-42.p.rapidapi.com/texttoimage";

  if (!gptApiKey || !gptUrl) {
    return res
      .status(500)
      .json({ error: "API key or URL is missing in environment variables" });
  }

  try {
    const { prompt }: RequestProps = req.body;

    const apiRes = await fetch(gptUrl, {
      method: "POST",
      body: JSON.stringify({ text: prompt, width: WIDTH, height: HEIGHT }),
      headers: {
        "x-rapidapi-key": gptApiKey.trim(),
        "x-rapidapi-host": "chatgpt-42.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });

    if (!apiRes.ok) {
      throw new Error("Failed to fetch from image-generation endpoint");
    }

    const data = await apiRes.json();
    const imageUrl = data?.generated_image ||
      "https://via.placeholder.com/600x400?text=Generated+Image";

    return res.status(200).json({ message: imageUrl });
  } catch (error) {
    console.error("Error in API route:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export default handler;