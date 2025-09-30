import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState("");

  const handleGenerateImage = async () => {
    // Here you could call an API with the prompt
    console.log("Generating images for prompt:", prompt);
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
          className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Generate Image
        </button>
      </div>
    </div>
  );
};

export default Home;