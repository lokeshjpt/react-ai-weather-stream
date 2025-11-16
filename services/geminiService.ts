
import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined in environment variables");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function* streamWeatherReport(location: string): AsyncGenerator<string> {
  const prompt = `
    Act as a high-tech weather analysis server, part of the "Spring AI Multi-Client Platform (MCP)".
    Your response will be streamed to a client application.
    For the location "${location}", generate a detailed and engaging weather report.
    Start with a location header and a brief, atmospheric summary.
    Then, provide current conditions: Temperature (in Celsius and Fahrenheit), Humidity, Wind Speed (km/h and mph), and "Feels Like" temperature.
    Finally, provide a detailed 3-day forecast with highs and lows for each day.
    Format the entire response in clean Markdown.
    
    CRITICAL: Stream the response as if it's being generated in real-time, one or two words at a time, to simulate a live data feed.
    Example Structure:
    # Weather Report: [Location]
    > A brief, engaging summary...

    ## Current Conditions
    - **Temperature**: X°C / Y°F
    - **Feels Like**: X°C / Y°F
    - **Humidity**: X%
    - **Wind**: X km/h (Y mph)

    ## 3-Day Forecast
    ### [Day 1 Name]
    - **High**: X°C / Y°F
    - **Low**: X°C / Y°F
    - **Conditions**: [Description]

    ### [Day 2 Name]
    ...

    ### [Day 3 Name]
    ...
  `;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
  
    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error generating content stream:", error);
    throw new Error("Failed to connect to the AI service. Please check your API configuration.");
  }
}
