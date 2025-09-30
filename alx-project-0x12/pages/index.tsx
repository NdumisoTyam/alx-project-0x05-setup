import React, { useEffect, useState } from "react";
import ImageCard from "@/components/common/ImageCard";
import useFetchData from "@/hooks/useFetchData";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");

  const { isLoading, responseData, generatedImages, fetchData } =
    useFetchData<{ message: string }, { prompt: string }>();

  const handleGenerateImage = () => {
    fetchData("/api/generate-image", { prompt });
  };

  useEffect(() => {
    if (!isLoading && responseData?.message) {
      setImageUrl(responseData.message);
    }
  }, [isLoading, responseData]);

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
          onChange={e => setPrompt(e.target.value)}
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

        {responseData?.message && (
          <ImageCard
            imageUrl={responseData.message}
            prompt={prompt}
            action={() => setImageUrl(responseData.message)}
          />
        )}
      </div>

      {generatedImages.length > 0 && (
        <div className="w-full max-w-[1100px] mt-8">
          <h3 className="text-xl text-center mb-4">Generated Images</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 border p-2 h-96 overflow-y-scroll">
            {generatedImages.map(({ imageUrl, prompt }, idx) => (
              <ImageCard
                key={idx}
                imageUrl={imageUrl}
                prompt={prompt}
                action={() => setImageUrl(imageUrl)}
                width="w-full"
                height="h-40"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;