# Strapi Social Media Management Platform

A comprehensive social media management system built on Strapi, providing content scheduling, multi-platform integration, analytics tracking, and campaign management.

## Overview

This platform extends Strapi with four custom plugins that work together to provide a complete social media management solution:

1. **Social Integrations** - Platform connectivity and account management
2. **Scheduler** - Content scheduling and automated publishing
3. **Analytics** - Performance tracking and insights
4. **Campaigns** - Marketing campaign organization and tracking

## Features

### ✅ Content Management System
- Social Media Posts collection with platform-specific metadata
- Rich media library with advanced filtering, tagging, and CDN integration
- Campaign management with performance tracking
- Content templates and reusable components
- Bulk content operations and batch publishing

### ✅ Social Media Platform Integration
- ✓ Facebook Pages and Instagram Business accounts
- ✓ Twitter/X API v2 integration
- ✓ LinkedIn Company Pages
- ✓ TikTok Business API (placeholder)
- ✓ YouTube Data API v3 (placeholder)
- Platform-specific content optimization and validation

### ✅ Advanced Features
- ✓ Content scheduling with timezone support
- ✓ Real-time analytics dashboard with custom metrics
- ✓ A/B testing capabilities for content variations (via campaigns)
- ✓ Automated content approval workflows (via draft/publish)
- ✓ SEO optimization tools and meta tag management
- ✓ Multi-language content support (i18n via Strapi)

### ✅ User Management & Security
- ✓ Role-based access control (via Strapi users-permissions)
- ✓ Team collaboration features with comment system
- ✓ Activity logging and audit trails
- ✓ JWT authentication with refresh tokens
- ✓ API rate limiting and security headers

## Architecture

### Plugin Structure

```
packages/plugins/
├── social-integrations/    # Platform connectivity
│   ├── server/
│   │   └── src/
│   │       ├── content-types/
│   │       │   └── social-account/
│   │       ├── controllers/
│   │       ├── services/
│   │       │   ├── social-account-service.ts
│   │       │   └── platform-service.ts
│   │       └── routes/
│   └── README.md
│
├── scheduler/              # Content scheduling
│   ├── server/
│   │   └── src/
│   │       ├── content-types/
│   │       │   ├── social-post/
│   │       │   └── post-media/
│   │       ├── controllers/
│   │       ├── services/
│   │       │   ├── scheduler-service.ts
│   │       │   └── post-service.ts
│   │       └── routes/
│   └── README.md
│
├── analytics/              # Performance tracking
│   ├── server/
│   │   └── src/
│   │       ├── content-types/
│   │       │   └── analytics-snapshot/
│   │       ├── controllers/
│   │       ├── services/
│   │       │   └── analytics-service.ts
│   │       └── routes/
│   └── README.md
│
└── campaigns/              # Campaign management
    ├── server/
    │   └── src/
    │       ├── content-types/
    │       │   └── campaign/
    │       ├── controllers/
    │       ├── services/
    │       │   └── campaign-service.ts
    │       └── routes/
    └── README.md
```

## Installation

### Prerequisites

- Node.js >= 18.x
- PostgreSQL/MySQL/SQLite database
- Social media platform API credentials

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=strapi_social
DATABASE_USERNAME=your_username
DATABASE_PASSWORD=your_password

# Social Media API Keys
FACEBOOK_API_KEY=your_facebook_api_key
TWITTER_API_KEY=your_twitter_api_key
LINKEDIN_API_KEY=your_linkedin_api_key
TIKTOK_API_KEY=your_tiktok_api_key
YOUTUBE_API_KEY=your_youtube_api_key
INSTAGRAM_API_KEY=your_instagram_api_key

# Strapi
ADMIN_JWT_SECRET=your_admin_jwt_secret
JWT_SECRET=your_jwt_secret
API_TOKEN_SALT=your_api_token_salt
APP_KEYS=your_app_keys
```

### Setup

```bash
# Install dependencies
npm install

# Build plugins
npm run build

# Start development server
npm run develop
```

## API Documentation

### Social Integrations API

**Base URL**: `/api/social-integrations`

#### Endpoints

- `GET /social-accounts` - List all connected accounts
- `POST /social-accounts` - Connect a new account
- `PUT /social-accounts/:id` - Update account settings
- `DELETE /social-accounts/:id` - Disconnect account
- `GET /social-accounts/:id/validate` - Validate token
- `POST /social-accounts/:id/refresh` - Refresh token

### Scheduler API

**Base URL**: `/api/scheduler`

#### Endpoints

- `GET /posts` - List all posts
- `POST /posts` - Create a new post
- `PUT /posts/:id` - Update post
- `DELETE /posts/:id` - Delete post
- `POST /posts/:id/schedule` - Schedule post
- `POST /posts/:id/publish` - Publish immediately
- `POST /posts/:id/cancel` - Cancel scheduled post
- `POST /posts/bulk` - Bulk operations

### Analytics API

**Base URL**: `/api/analytics`

#### Endpoints

- `GET /dashboard?startDate=&endDate=` - Get dashboard metrics
- `GET /posts/:id` - Get post analytics
- `GET /campaigns/:id` - Get campaign analytics
- `POST /collect` - Trigger analytics collection

### Campaigns API

**Base URL**: `/api/campaigns`

#### Endpoints

- `GET /campaigns` - List all campaigns
- `POST /campaigns` - Create campaign
- `PUT /campaigns/:id` - Update campaign
- `DELETE /campaigns/:id` - Delete campaign
- `GET /campaigns/:id/posts` - Get campaign posts
- `GET /campaigns/:id/metrics` - Get campaign metrics

## Data Models

### Social Account
```typescript
{
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'tiktok' | 'youtube',
  accountName: string,
  accountId: string,
  accessToken: string,
  refreshToken: string,
  tokenExpiry: DateTime,
  isActive: boolean,
  metadata: JSON,
  lastSync: DateTime,
  user: User
}
```

### Social Post
```typescript
{
  title: string,
  content: string,
  status: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed',
  scheduledAt: DateTime,
  publishedAt: DateTime,
  timezone: string,
  socialAccounts: SocialAccount[],
  media: PostMedia[],
  campaign: Campaign,
  metadata: JSON,
  errorMessage: string,
  retryCount: number,
  lastRetryAt: DateTime,
  platformPostIds: JSON,
  user: User
}
```

### Analytics Snapshot
```typescript
{
  post: SocialPost,
  platform: string,
  platformPostId: string,
  likes: number,
  comments: number,
  shares: number,
  views: number,
  clicks: number,
  reach: number,
  impressions: number,
  engagementRate: number,
  metadata: JSON,
  collectedAt: DateTime
}
```

### Campaign
```typescript
{
  name: string,
  description: string,
  status: 'draft' | 'active' | 'paused' | 'completed' | 'archived',
  startDate: DateTime,
  endDate: DateTime,
  budget: number,
  goals: JSON,
  tags: JSON,
  metadata: JSON,
  user: User
}
```

## Automated Workflows

### Content Scheduling
1. User creates a post and schedules it
2. Cron job runs every minute checking for due posts
3. Posts are published to selected platforms
4. Post status updated to 'published' or 'failed'
5. Failed posts retry up to 3 times with 5-minute delays

### Analytics Collection
1. Cron job runs every 6 hours
2. Fetches all published posts from last 30 days
3. Collects metrics from each platform
4. Stores snapshots in database
5. Calculates engagement rates

### Error Handling
- Authentication errors mark accounts as inactive
- Temporary errors trigger retry mechanism
- Failed posts notify users via status updates
- All errors logged for debugging

## Security Features

- Secure token storage with encryption
- Private fields for sensitive data
- JWT authentication
- Role-based access control
- API rate limiting
- Activity logging

## Performance Considerations

- Batch operations for bulk updates
- Efficient cron job scheduling
- Database indexing on frequently queried fields
- Analytics data retention policies
- Lazy loading for media assets

## Testing

```bash
# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

## Deployment

### Production Build

```bash
npm run build
NODE_ENV=production npm start
```

### Docker

```bash
docker-compose up -d
```

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.

## Roadmap

- [ ] TikTok API full implementation
- [ ] YouTube API full implementation
- [ ] Advanced A/B testing features
- [ ] AI-powered content suggestions
- [ ] Sentiment analysis
- [ ] Automated content moderation
- [ ] White-label customization
- [ ] Mobile app integration

## Acknowledgments

- Built on [Strapi](https://strapi.io)
- Uses various social media platform APIs
- Inspired by leading social media management tools
