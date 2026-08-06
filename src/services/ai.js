// Import the official Google Gen AI SDK
const { GoogleGenAI } = require('@google/genai');
// Import environment configuration to access GEMINI_API_KEY
const env = require('../config/env');

// Initialize the Gemini client using our secret key
const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

/**
 * Helper delay function to wait specified milliseconds.
 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Sends profile data to Gemini with automatic retry support for temporary server errors.
 * @param {Object} profileData - Raw profile information.
 * @param {number} retries - Number of remaining retry attempts.
 * @returns {Promise<string>} - Generated executive briefing text.
 */
async function generateProspectBrief(profileData, retries = 3) {
  const prompt = `
You are an expert executive research assistant.
Analyze the following LinkedIn profile data and write a concise briefing report for a sales outreach call.

Profile Data:
- Name: ${profileData.name}
- Title: ${profileData.title}
- Company: ${profileData.company}
- Summary: ${profileData.summary}
- Recent Posts: ${JSON.stringify(profileData.recentPosts)}

Structure your report into 3 sections:
1. Key Pain Points & Industry Focus
2. Ideal Value Proposition (How to frame an offer)
3. Personalization Hook (A personalized opening line for outreach)
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    // If we hit a temporary 503 error and have retry attempts remaining, pause and try again
    const is503Error = error.message && error.message.includes('503');
    if (is503Error && retries > 0) {
      console.warn(`\n[!] Gemini API busy (503). Retrying in 2 seconds... (${retries} attempts left)`);
      await delay(2000); // Wait 2 seconds
      return generateProspectBrief(profileData, retries - 1);
    }

    // Rethrow if it's not a 503 or out of retries
    console.error('Error generating prospect brief in ai.js:', error.message);
    throw error;
  }
}

module.exports = {
  generateProspectBrief,
};