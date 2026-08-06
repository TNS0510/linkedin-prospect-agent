// Import our services and utilities using relative paths
const { fetchProfileData } = require('./services/linkedin');
const { generateProspectBrief } = require('./services/ai');
const { formatBriefOutput } = require('./utils/parser');
const { saveBriefToFile } = require('./utils/fileSaver');
const { isValidLinkedinUrl } = require('./utils/validator');

/**
 * Main orchestration function that executes the full prospect research agent pipeline.
 * @param {string} targetUrl - The LinkedIn URL of the prospect to research.
 */
async function runAgent(targetUrl) {
  console.log('--- LinkedIn Prospect Research Agent Initialized ---\n');

  // Defensive Guardrail: Validate input format before running pipeline
  if (!isValidLinkedinUrl(targetUrl)) {
    console.error(`[X] Invalid Input: "${targetUrl}" is not a valid LinkedIn profile URL.`);
    console.error('Please provide a URL matching format: https://www.linkedin.com/in/username\n');
    return;
  }

  try {
    // Step 1: Fetch raw profile data from our LinkedIn service
    const profileData = await fetchProfileData(targetUrl);
    console.log(`[1/4] Successfully fetched profile data for ${profileData.name}`);

    // Step 2: Send data to our AI service to generate raw insights
    console.log('[2/4] Analyzing prospect data with Gemini...');
    const rawBrief = await generateProspectBrief(profileData);

    // Step 3: Clean and format the output using our parser utility
    console.log('[3/4] Formatting executive summary report...\n');
    const finalReport = formatBriefOutput(rawBrief, profileData.name);

    // Output the final formatted report to the console
    console.log(finalReport);

    // Step 4: Save the formatted report to disk
    console.log('\n[4/4] Saving research brief to disk...');
    const savedPath = saveBriefToFile(finalReport, targetUrl);
    console.log(`[✔] Report successfully saved to: ${savedPath}`);

  } catch (error) {
    console.error('\n[X] Agent Execution Failed!');
    console.error('Reason:', error.message);
  }
}

// Read the URL argument provided from the command line (process.argv[2])
const inputUrl = process.argv[2] || 'https://www.linkedin.com/in/sarah-jenkins-tech';

// Execute the agent with the dynamic input
runAgent(inputUrl);