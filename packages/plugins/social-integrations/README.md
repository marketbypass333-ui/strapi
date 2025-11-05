# Strapi Plugin - Social Integrations

This plugin provides social media platform integration and account management for Strapi.

## Features

- Connect and manage multiple social media accounts (Facebook, Instagram, Twitter, LinkedIn, TikTok, YouTube)
- Secure token storage and automatic refresh
- Platform-specific API integration
- Publishing capabilities for each platform
- Analytics data collection from connected accounts

## Installation

This plugin is part of the Strapi monorepo and is automatically available.

## Configuration

Add your social media API keys to your environment variables:

```env
FACEBOOK_API_KEY=your_facebook_api_key
TWITTER_API_KEY=your_twitter_api_key
LINKEDIN_API_KEY=your_linkedin_api_key
TIKTOK_API_KEY=your_tiktok_api_key
YOUTUBE_API_KEY=your_youtube_api_key
INSTAGRAM_API_KEY=your_instagram_api_key
```

## API Endpoints

### Social Accounts

- `GET /social-integrations/social-accounts` - List all social accounts
- `GET /social-integrations/social-accounts/:id` - Get a specific social account
- `POST /social-integrations/social-accounts` - Create a new social account
- `PUT /social-integrations/social-accounts/:id` - Update a social account
- `DELETE /social-integrations/social-accounts/:id` - Delete a social account
- `GET /social-integrations/social-accounts/:id/validate` - Validate account token
- `POST /social-integrations/social-accounts/:id/refresh` - Refresh account token

## Content Types

### Social Account

- `platform`: Enumeration (facebook, instagram, twitter, linkedin, tiktok, youtube)
- `accountName`: String
- `accountId`: String
- `accessToken`: Text (private)
- `refreshToken`: Text (private)
- `tokenExpiry`: DateTime
- `isActive`: Boolean
- `metadata`: JSON
- `lastSync`: DateTime
- `user`: Relation to User

## License

MIT
