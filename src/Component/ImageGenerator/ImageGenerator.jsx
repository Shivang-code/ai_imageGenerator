import './ImageGenerator.css';
import default_image from '../Assets/default_image.svg';
import { useRef, useState } from 'react';

function ImageGenerator() {
  const [imageUrl, setImageUrl] = useState(default_image); // Default image as placeholder
  const [loading, setLoading] = useState(false); // For showing loading state
  const inputRef = useRef(null);

  const imageGenerator = async () => {
    const prompt = inputRef.current.value.trim();
    if (!prompt) {
      alert("Please enter a description!");
      return;
    }

    setLoading(true); // Set loading state to true

    try {
      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer YOUR_API_KEY_HERE`, // Replace with a secure backend solution
        },
        body: JSON.stringify({
          prompt,
          n: 1,
          size: "512x512",
        }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();
      const imageUrl = data?.data?.[0]?.url;

      if (imageUrl) {
        setImageUrl(imageUrl); // Update image URL
      } else {
        alert("Image generation failed. Please try again!");
      }
    } catch (error) {
      console.error("Error generating image:", error);
      alert("An error occurred while generating the image. Please try again.");
    } finally {
      setLoading(false); // Set loading state to false
    }
  };

  return (
    <div className="ai-image-generator">
      <div className="header">
        AI Image <span>Generator</span>
      </div>

      <div className="img_loading">
        <div className="image">
          {loading ? (
            <p>Loading...</p> // Show a loading message or spinner while waiting
          ) : (
            <img src={imageUrl} alt="Generated result" />
          )}
        </div>
      </div>

      <div className="search-box">
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Describe what you want to search"
        />
        <div onClick={imageGenerator} className="generate-btn">
          Generate
        </div>
      </div>
    </div>
  );
}

export default ImageGenerator;
