import React, { useState } from "react";
import ImageCard from "@/components/common/ImageCard";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    setIsLoading(true);
    try {
      const resp = await fetch("/api/generate-image", {
        method: "POST",
        body: JSON.stringify({ prompt }),
        headers: { "Content-Type": "application/json" },
      });

      if (!resp.ok) {
        console.error("Image generation failed");
        setIsLoading(false);
        return;
      }

      const { message } = await resp.json();
      setImageUrl(message);
    } catch (err) {
      console.error("Error calling API:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center w-full max-w-md">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <button
          onClick={handleGenerateImage}
          disabled={!prompt.trim() || isLoading}
          className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition duration-200"
        >
          {isLoading ? "Loading..." : "Generate Image"}
        </button>

        {imageUrl && (
          <ImageCard
            imageUrl={imageUrl}
            prompt={prompt}
            action={(path) => setImageUrl(path)}
          />
        )}
      </div>
    </div>
  );
};

export default Home;