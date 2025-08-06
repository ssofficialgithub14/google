
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { SearchResult, GroundingSource } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchSearchResults(query: string): Promise<SearchResult> {
  try {
    const result: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Answer the following query: "${query}". Provide a comprehensive answer based on the search results.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const text = result.text;

    const rawSources = result.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = rawSources
      .map((chunk: any) => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || '',
      }))
      .filter((source: GroundingSource) => source.uri && source.title);

    // Deduplicate sources based on URI
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());
    
    return { text, sources: uniqueSources };
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to fetch search results: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching search results.");
  }
}
