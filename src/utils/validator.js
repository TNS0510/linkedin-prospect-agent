/**
 * Validates whether a provided string is a properly formatted LinkedIn profile URL.
 * @param {string} url - The URL string to test.
 * @returns {boolean} - True if valid, false otherwise.
 */
function isValidLinkedinUrl(url) {
  if (!url || typeof url !== 'string') {
    return false;
  }

  // Check if the URL starts with standard http/https and includes linkedin.com/in/
  const linkedinRegex = /^https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/;
  return linkedinRegex.test(url.trim());
}

module.exports = {
  isValidLinkedinUrl,
};