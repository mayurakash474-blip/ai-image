import { GoogleGenAI } from "@google/genai";

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

/**
 * Generates images using the Google Gemini API (Imagen model).
 * @param prompt The text prompt to generate images from.
 * @param numImages The number of images to generate.
 * @param aspectRatio The desired aspect ratio for the images.
 * @returns A promise that resolves to an array of base64 data URLs for the generated images.
 */
export const generateImages = async (
  prompt: string,
  numImages: number,
  aspectRatio: AspectRatio
): Promise<string[]> => {
  if (!process.env.API_KEY) {
    throw new Error(
      "API key not found. Please make sure the API_KEY environment variable is set."
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: numImages,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("The API did not return any images. The prompt might be too restrictive or violate safety policies.");
    }
    
    const imageUrls = response.generatedImages.map(img => {
      const base64ImageBytes = img.image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    });

    return imageUrls;

  } catch (error) {
    console.error("Error generating images:", error);
    // Enhance error message for common issues
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            throw new Error('The provided API key is not valid. Please check your credentials.');
        }
        if (error.message.includes('quota')) {
            throw new Error('You have exceeded your API quota. Please check your billing account or try again later.');
        }
    }
    throw new Error("Failed to generate images. Please check the console for more details.");
  }
};
