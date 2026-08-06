// Import the dotenv package to read our .env file
const dotenv = require('dotenv');

// Inject the environment variables from .env into process.env
dotenv.config();

// Export the Gemini API key and server port for use across the app
module.exports = {
  geminiApiKey: process.env.GEMINI_API_KEY,
  port: process.env.PORT || 3000,
};