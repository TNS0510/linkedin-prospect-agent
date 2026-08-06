/**
 * Simulates fetching profile data from LinkedIn based on a provided profile URL.
 * @param {string} profileUrl - The LinkedIn profile URL to fetch.
 * @returns {Promise<Object>} - Resolved object containing raw profile data.
 */
async function fetchProfileData(profileUrl) {
  console.log(`[LinkedIn Service] Fetching profile data for: ${profileUrl}`);

  // Extract the name slug from the URL (e.g. "alex-rivera" from "linkedin.com/in/alex-rivera")
  const urlParts = profileUrl.split('/in/')[1] || 'default-user';
  const rawSlug = urlParts.replace(/\/$/, ''); // Remove trailing slash if present
  
  // Convert slug "alex-rivera" -> "Alex Rivera"
  const formattedName = rawSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    name: formattedName,
    title: 'VP of Growth & Strategy',
    company: 'Apex Tech Solutions',
    summary: 'Growth leader passionate about B2B SaaS, AI-driven automation, and outbound sales efficiency.',
    recentPosts: [
      'How to scale personalized outbound sales emails without sacrificing quality.',
      'AI agents are completely overhauling how SDRs prepare for discovery calls.',
    ],
  };
}

module.exports = {
  fetchProfileData,
};