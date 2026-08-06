// Import Node.js built-in file system and path modules
const fs = require('fs');
const path = require('path');

/**
 * Saves a generated text report to an exports folder on disk.
 * @param {string} reportContent - The full formatted brief string.
 * @param {string} profileUrl - The original prospect LinkedIn URL.
 * @returns {string} - The file path where the brief was saved.
 */
function saveBriefToFile(reportContent, profileUrl) {
  // Extract slug name from URL (e.g., "alex-rivera")
  const urlParts = profileUrl.split('/in/')[1] || 'prospect';
  const slugName = urlParts.replace(/\/$/, '').toLowerCase();

  // Define target directory path: <project_root>/exports
  const exportsDir = path.join(__dirname, '../../exports');

  // Ensure the exports folder exists on disk
  if (!fs.existsSync(exportsDir)) {
    fs.mkdirSync(exportsDir, { recursive: true });
  }

  // Construct file path (e.g., exports/alex-rivera-brief.txt)
  const filePath = path.join(exportsDir, `${slugName}-brief.txt`);

  // Write content to file
  fs.writeFileSync(filePath, reportContent, 'utf8');

  return filePath;
}

// Export function for use in index.js
module.exports = {
  saveBriefToFile,
};