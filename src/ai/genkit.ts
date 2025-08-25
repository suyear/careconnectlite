import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI(
      process.env.NODE_ENV === 'development' &&
        !process.env.GEMINI_API_KEY &&
        !process.env.GOOGLE_API_KEY
        ? {dev: {apiKey: 'mock-api-key'}}
        : {}
    ),
  ],
  model: 'googleai/gemini-2.0-flash',
});
