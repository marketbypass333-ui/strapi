# Strapi Plugin - Analytics

Analytics and performance tracking plugin for social media posts.

## Features

- Automatic analytics collection via cron jobs
- Real-time metrics dashboard
- Performance tracking across platforms
- Campaign-level analytics
- Historical data tracking
- Engagement rate calculations

## Cron Jobs

The plugin runs a cron job every 6 hours to collect analytics data from all published posts.

## API Endpoints

- `POST /analytics/collect` - Manually trigger analytics collection
- `GET /analytics/posts/:id` - Get analytics for a specific post
- `GET /analytics/campaigns/:id` - Get analytics for a campaign
- `GET /analytics/dashboard` - Get dashboard metrics

### Dashboard Query Parameters

- `startDate`: Start date for metrics (ISO format)
- `endDate`: End date for metrics (ISO format)

## Content Types

### Analytics Snapshot

- `post`: Relation to Social Post
- `platform`: Enumeration (facebook, instagram, twitter, linkedin, tiktok, youtube)
- `platformPostId`: String
- `likes`: Integer
- `comments`: Integer
- `shares`: Integer
- `views`: Integer
- `clicks`: Integer
- `reach`: Integer
- `impressions`: Integer
- `engagementRate`: Float
- `metadata`: JSON
- `collectedAt`: DateTime

## Configuration

```javascript
{
  collectionInterval: 6 * 60 * 60 * 1000, // 6 hours
  retentionDays: 90 // Keep data for 90 days
}
```

## Metrics

The plugin tracks the following metrics:

- **Likes**: Number of likes/reactions
- **Comments**: Number of comments
- **Shares**: Number of shares/retweets
- **Views**: Number of views
- **Clicks**: Number of clicks
- **Reach**: Number of unique users reached
- **Impressions**: Total number of impressions
- **Engagement Rate**: Percentage of users who engaged

## License

MIT
