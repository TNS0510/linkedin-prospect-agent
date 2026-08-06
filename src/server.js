const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const { fetchProfileData } = require('./services/linkedin');
const { generateProspectBrief } = require('./services/ai');
const { formatBriefOutput } = require('./utils/parser');
const { saveBriefToFile } = require('./utils/fileSaver');
const { isValidLinkedinUrl } = require('./utils/validator');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable JSON body parsing and Cross-Origin Resource Sharing (CORS)
app.use(cors());
app.use(express.json());

/**
 * POST /api/research
 * Accepts body: { url: "https://www.linkedin.com/in/username" }
 */
app.post('/api/research', async (req, res) => {
  const { url } = req.body;

  // 1. Guardrail Validation
  if (!isValidLinkedinUrl(url)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid LinkedIn profile URL structure. Expected format: https://www.linkedin.com/in/username',
    });
  }

  try {
    // 2. Fetch profile data
    const profileData = await fetchProfileData(url);

    // 3. Generate raw briefing from Gemini
    const rawBrief = await generateProspectBrief(profileData);

    // 4. Format executive summary
    const formattedBrief = formatBriefOutput(rawBrief, profileData.name);

    // 5. Persist to file
    const savedPath = saveBriefToFile(formattedBrief, url);

    // 6. Return response to React frontend
    return res.json({
      success: true,
      data: {
        name: profileData.name,
        brief: formattedBrief,
        savedPath: savedPath,
      },
    });
  } catch (error) {
    console.error('API Error:', error.message);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to process prospect research.',
    });
  }
});

// Start the Express HTTP server
app.listen(PORT, () => {
  console.log(`\n🚀 Prospect Research Agent API running on http://localhost:${PORT}`);
});