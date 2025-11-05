# Strapi Plugin - Scheduler

Content scheduling and publishing plugin for social media posts.

## Features

- Create and manage social media posts
- Schedule posts for future publication
- Automatic publishing via cron jobs
- Multi-platform support
- Retry mechanism for failed posts
- Timezone support
- Bulk operations
- Media management

## Cron Jobs

The plugin runs a cron job every minute to check for scheduled posts and publish them automatically.

## API Endpoints

### Posts

- `GET /scheduler/posts` - List all posts
- `GET /scheduler/posts/:id` - Get a specific post
- `POST /scheduler/posts` - Create a new post
- `PUT /scheduler/posts/:id` - Update a post
- `DELETE /scheduler/posts/:id` - Delete a post
- `POST /scheduler/posts/bulk` - Bulk create posts
- `PUT /scheduler/posts/bulk` - Bulk update posts
- `DELETE /scheduler/posts/bulk` - Bulk delete posts

### Scheduling

- `POST /scheduler/posts/:id/schedule` - Schedule a post
- `POST /scheduler/posts/:id/publish` - Publish a post immediately
- `POST /scheduler/posts/:id/cancel` - Cancel scheduled post
- `POST /scheduler/process-scheduled` - Manually trigger scheduled posts processing

## Content Types

### Social Post

- `title`: String
- `content`: Text
- `status`: Enumeration (draft, scheduled, publishing, published, failed)
- `scheduledAt`: DateTime
- `publishedAt`: DateTime
- `timezone`: String
- `socialAccounts`: Relation to Social Accounts (many-to-many)
- `media`: Relation to Post Media (one-to-many)
- `campaign`: Relation to Campaign
- `metadata`: JSON
- `errorMessage`: Text
- `retryCount`: Integer
- `lastRetryAt`: DateTime
- `platformPostIds`: JSON
- `user`: Relation to User

### Post Media

- `name`: String
- `mediaType`: Enumeration (image, video, gif, document)
- `url`: String
- `altText`: String
- `size`: Integer
- `mimeType`: String
- `tags`: JSON
- `metadata`: JSON

## Configuration

```javascript
{
  maxRetries: 3,
  retryDelay: 300000, // 5 minutes
  timezone: 'UTC'
}
```

## License

MIT
