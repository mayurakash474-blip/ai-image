import React, { useState, useCallback } from 'react';
import { generateImages as callGenerateImagesApi } from './services/geminiService';
import { Spinner } from './components/Spinner';

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

const aspectRatios: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];
const imageCountOptions = [1, 2, 3, 4];

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [numberOfImages, setNumberOfImages] = useState<number>(1);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const images = await callGenerateImagesApi(prompt, numberOfImages, aspectRatio);
      setGeneratedImages(images);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, numberOfImages, aspectRatio, isLoading]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            Mayur Image Generator
          </h1>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">
        {/* Controls Panel */}
        <div className="w-full lg:w-1/3 xl:w-1/4 flex-shrink-0">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-6 sticky top-24">
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
                Enter your prompt
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A futuristic cityscape at sunset, neon lights reflecting on wet streets"
                className="w-full h-32 p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-gray-500"
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="image-count" className="block text-sm font-medium text-gray-300 mb-2">
                Number of images
              </label>
              <select
                id="image-count"
                value={numberOfImages}
                onChange={(e) => setNumberOfImages(parseInt(e.target.value, 10))}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                disabled={isLoading}
              >
                {imageCountOptions.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="aspect-ratio" className="block text-sm font-medium text-gray-300 mb-2">
                Aspect ratio
              </label>
              <select
                id="aspect-ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                disabled={isLoading}
              >
                {aspectRatios.map((ratio) => (
                  <option key={ratio} value={ratio}>
                    {ratio}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt}
              className="w-full flex items-center justify-center p-3 font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-600 rounded-md shadow-lg hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              {isLoading ? (
                <>
                  <Spinner />
                  Generating...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                     <path d="M10 2.5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V3.25A.75.75 0 0110 2.5zM10 12a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5a.75.75 0 01.75-.75zM13.896 5.396a.75.75 0 011.06 0l2.475 2.475a.75.75 0 010 1.06l-2.475 2.475a.75.75 0 01-1.06-1.06L14.94 9 13.896 7.957a.75.75 0 010-1.061l-.001-.001zm-7.792 0a.75.75 0 010 1.06L5.059 8.001 6.104 9.043a.75.75 0 01-1.06 1.06L2.569 7.628a.75.75 0 010-1.06l2.475-2.475a.75.75 0 011.06 0z" />
                  </svg>
                  Generate
                </>
              )}
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="w-full lg:w-2/3 xl:w-3/4 bg-gray-800/50 rounded-lg p-6 flex-grow">
          <div className="h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <Spinner large={true} />
                <p className="mt-4 text-lg">Generating your masterpieces...</p>
                <p className="text-sm">This may take a moment.</p>
              </div>
            )}
            {error && (
              <div className="flex flex-col items-center justify-center h-full text-red-400 bg-red-900/20 rounded-lg p-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-semibold">An error occurred</p>
                <p className="text-sm text-center">{error}</p>
              </div>
            )}
            {!isLoading && !error && generatedImages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <h2 className="text-2xl font-semibold">Welcome!</h2>
                <p className="mt-2 text-center">Your generated images will appear here. <br/> Describe what you want to create in the panel.</p>
              </div>
            )}
            {!isLoading && generatedImages.length > 0 && (
              <div className={`grid gap-4 ${numberOfImages > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {generatedImages.map((src, index) => (
                  <div key={index} className="bg-gray-700 rounded-lg overflow-hidden shadow-xl transition-transform duration-300 hover:scale-105">
                    <img
                      src={src}
                      alt={`Generated image ${index + 1} for prompt: ${prompt}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-900 border-t border-gray-700 p-4 mt-8">
        <div className="container mx-auto text-center text-sm text-gray-500">
          <p>Powered by Google Gemini & Imagen 4.0</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
