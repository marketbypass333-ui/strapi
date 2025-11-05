# Strapi Plugin - Campaigns

Campaign management plugin for organizing and tracking social media marketing campaigns.

## Features

- Create and manage marketing campaigns
- Group posts by campaign
- Track campaign metrics
- Campaign status management
- Budget tracking
- Goal setting and tracking

## API Endpoints

- `GET /campaigns/campaigns` - List all campaigns
- `GET /campaigns/campaigns/:id` - Get a specific campaign
- `POST /campaigns/campaigns` - Create a new campaign
- `PUT /campaigns/campaigns/:id` - Update a campaign
- `DELETE /campaigns/campaigns/:id` - Delete a campaign
- `GET /campaigns/campaigns/:id/posts` - Get all posts in a campaign
- `GET /campaigns/campaigns/:id/metrics` - Get campaign metrics

## Content Types

### Campaign

- `name`: String (unique)
- `description`: Text
- `status`: Enumeration (draft, active, paused, completed, archived)
- `startDate`: DateTime
- `endDate`: DateTime
- `budget`: Decimal
- `goals`: JSON
- `tags`: JSON
- `metadata`: JSON
- `user`: Relation to User

## Campaign Status

- **draft**: Campaign is being planned
- **active**: Campaign is currently running
- **paused**: Campaign is temporarily paused
- **completed**: Campaign has ended
- **archived**: Campaign is archived

## Campaign Metrics

The plugin provides the following metrics for each campaign:

- Total number of posts
- Number of published posts
- Number of scheduled posts
- Number of failed posts
- Number of draft posts

Combined with the analytics plugin, you can also track:

- Total engagement (likes, comments, shares)
- Total reach and impressions
- Average engagement rate
- Campaign ROI

## License

MIT
