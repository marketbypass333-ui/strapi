export default {
  default: {
    apiKeys: {
      facebook: process.env.FACEBOOK_API_KEY || '',
      twitter: process.env.TWITTER_API_KEY || '',
      linkedin: process.env.LINKEDIN_API_KEY || '',
      tiktok: process.env.TIKTOK_API_KEY || '',
      youtube: process.env.YOUTUBE_API_KEY || '',
      instagram: process.env.INSTAGRAM_API_KEY || '',
    },
    retryAttempts: 3,
    retryDelay: 5000, // 5 seconds
  },
  validator: () => {},
};
