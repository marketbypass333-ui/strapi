import type { Core } from '@strapi/strapi';

const analyticsService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async collectAnalytics() {
    // Get all published posts from the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const posts: any = await strapi.entityService.findMany('plugin::scheduler.social-post', {
      filters: {
        status: 'published',
        publishedAt: {
          $gte: thirtyDaysAgo,
        },
      },
      populate: ['socialAccounts'],
    });

    if (!posts || posts.length === 0) {
      return;
    }

    strapi.log.info(`Collecting analytics for ${posts.length} posts`);

    const platformService = strapi.plugin('social-integrations').service('platform');

    for (const post of posts) {
      const platformPostIds = post.platformPostIds || {};

      for (const account of post.socialAccounts) {
        const platformData = platformPostIds[account.platform];
        
        if (!platformData || !platformData.success || !platformData.postId) {
          continue;
        }

        try {
          const analytics = await platformService.getAnalytics(
            account.platform,
            account,
            platformData.postId
          );

          // Calculate engagement rate
          const totalEngagements = (analytics.likes || 0) + (analytics.comments || 0) + (analytics.shares || 0);
          const engagementRate = analytics.reach ? (totalEngagements / analytics.reach) * 100 : 0;

          // Save or update analytics snapshot
          await strapi.entityService.create('plugin::analytics.analytics-snapshot', {
            data: {
              post: post.id,
              platform: account.platform,
              platformPostId: platformData.postId,
              likes: analytics.likes || 0,
              comments: analytics.comments || 0,
              shares: analytics.shares || 0,
              views: analytics.views || 0,
              clicks: analytics.clicks || 0,
              reach: analytics.reach || 0,
              impressions: analytics.impressions || 0,
              engagementRate: engagementRate,
              collectedAt: new Date(),
            },
          });
        } catch (error: any) {
          strapi.log.error(`Failed to collect analytics for post ${post.id} on ${account.platform}:`, error);
        }
      }
    }
  },

  async getPostAnalytics(postId: number) {
    const snapshots = await strapi.entityService.findMany('plugin::analytics.analytics-snapshot', {
      filters: {
        post: postId,
      },
      sort: { collectedAt: 'desc' },
    });

    // Get latest snapshot for each platform
    const latestByPlatform: any = {};
    for (const snapshot: any of snapshots) {
      if (!latestByPlatform[snapshot.platform]) {
        latestByPlatform[snapshot.platform] = snapshot;
      }
    }

    // Calculate totals
    const totals = {
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      clicks: 0,
      reach: 0,
      impressions: 0,
    };

    Object.values(latestByPlatform).forEach((snapshot: any) => {
      totals.likes += snapshot.likes || 0;
      totals.comments += snapshot.comments || 0;
      totals.shares += snapshot.shares || 0;
      totals.views += snapshot.views || 0;
      totals.clicks += snapshot.clicks || 0;
      totals.reach += snapshot.reach || 0;
      totals.impressions += snapshot.impressions || 0;
    });

    return {
      byPlatform: latestByPlatform,
      totals,
      history: snapshots,
    };
  },

  async getCampaignAnalytics(campaignId: number) {
    const posts: any = await strapi.entityService.findMany('plugin::scheduler.social-post', {
      filters: {
        campaign: campaignId,
        status: 'published',
      },
    });

    if (!posts || posts.length === 0) {
      return {
        totalPosts: 0,
        totals: {},
        posts: [],
      };
    }

    const aggregated = {
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      clicks: 0,
      reach: 0,
      impressions: 0,
    };

    const postsAnalytics = [];

    for (const post of posts) {
      const analytics = await this.getPostAnalytics(post.id);
      postsAnalytics.push({
        post: post,
        analytics: analytics.totals,
      });

      aggregated.likes += analytics.totals.likes;
      aggregated.comments += analytics.totals.comments;
      aggregated.shares += analytics.totals.shares;
      aggregated.views += analytics.totals.views;
      aggregated.clicks += analytics.totals.clicks;
      aggregated.reach += analytics.totals.reach;
      aggregated.impressions += analytics.totals.impressions;
    }

    return {
      totalPosts: posts.length,
      totals: aggregated,
      posts: postsAnalytics,
    };
  },

  async getDashboardMetrics(dateRange: { start: Date; end: Date }) {
    const posts: any = await strapi.entityService.findMany('plugin::scheduler.social-post', {
      filters: {
        publishedAt: {
          $gte: dateRange.start,
          $lte: dateRange.end,
        },
        status: 'published',
      },
    });

    const metrics = {
      totalPosts: posts.length,
      totalLikes: 0,
      totalComments: 0,
      totalShares: 0,
      totalReach: 0,
      averageEngagementRate: 0,
      topPerformingPosts: [],
    };

    const postsWithAnalytics = [];

    for (const post of posts) {
      const analytics = await this.getPostAnalytics(post.id);
      const totalEngagements = analytics.totals.likes + analytics.totals.comments + analytics.totals.shares;
      const engagementRate = analytics.totals.reach ? (totalEngagements / analytics.totals.reach) * 100 : 0;

      postsWithAnalytics.push({
        post,
        analytics: analytics.totals,
        engagementRate,
      });

      metrics.totalLikes += analytics.totals.likes;
      metrics.totalComments += analytics.totals.comments;
      metrics.totalShares += analytics.totals.shares;
      metrics.totalReach += analytics.totals.reach;
    }

    // Calculate average engagement rate
    if (postsWithAnalytics.length > 0) {
      const totalEngagementRate = postsWithAnalytics.reduce((sum: number, p: any) => sum + p.engagementRate, 0);
      metrics.averageEngagementRate = totalEngagementRate / postsWithAnalytics.length;
    }

    // Get top 10 performing posts
    metrics.topPerformingPosts = postsWithAnalytics
      .sort((a: any, b: any) => b.engagementRate - a.engagementRate)
      .slice(0, 10) as any;

    return metrics;
  },
});

export default analyticsService;
