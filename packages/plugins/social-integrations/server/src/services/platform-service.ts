import type { Core } from '@strapi/strapi';
import axios from 'axios';

const platformService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async publishPost(platform: string, accountData: any, postData: any) {
    const config = strapi.config.get('plugin.social-integrations');
    
    try {
      switch (platform) {
        case 'facebook':
          return await this.publishToFacebook(accountData, postData, config);
        case 'instagram':
          return await this.publishToInstagram(accountData, postData, config);
        case 'twitter':
          return await this.publishToTwitter(accountData, postData, config);
        case 'linkedin':
          return await this.publishToLinkedIn(accountData, postData, config);
        case 'tiktok':
          return await this.publishToTikTok(accountData, postData, config);
        case 'youtube':
          return await this.publishToYouTube(accountData, postData, config);
        default:
          throw new Error(`Unsupported platform: ${platform}`);
      }
    } catch (error: any) {
      strapi.log.error(`Failed to publish to ${platform}:`, error);
      throw error;
    }
  },

  async publishToFacebook(accountData: any, postData: any, config: any) {
    const url = `https://graph.facebook.com/v18.0/${accountData.accountId}/feed`;
    const response = await axios.post(url, {
      message: postData.content,
      access_token: accountData.accessToken,
    });
    return response.data;
  },

  async publishToInstagram(accountData: any, postData: any, config: any) {
    // Instagram requires media creation first, then publishing
    const url = `https://graph.facebook.com/v18.0/${accountData.accountId}/media`;
    const mediaResponse = await axios.post(url, {
      caption: postData.content,
      image_url: postData.mediaUrl,
      access_token: accountData.accessToken,
    });

    // Publish the media
    const publishUrl = `https://graph.facebook.com/v18.0/${accountData.accountId}/media_publish`;
    const response = await axios.post(publishUrl, {
      creation_id: mediaResponse.data.id,
      access_token: accountData.accessToken,
    });
    return response.data;
  },

  async publishToTwitter(accountData: any, postData: any, config: any) {
    const url = 'https://api.twitter.com/2/tweets';
    const response = await axios.post(
      url,
      {
        text: postData.content,
      },
      {
        headers: {
          Authorization: `Bearer ${accountData.accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  },

  async publishToLinkedIn(accountData: any, postData: any, config: any) {
    const url = 'https://api.linkedin.com/v2/ugcPosts';
    const response = await axios.post(
      url,
      {
        author: `urn:li:person:${accountData.accountId}`,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: {
              text: postData.content,
            },
            shareMediaCategory: 'NONE',
          },
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
        },
      },
      {
        headers: {
          Authorization: `Bearer ${accountData.accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  },

  async publishToTikTok(accountData: any, postData: any, config: any) {
    // TikTok API implementation (placeholder)
    throw new Error('TikTok publishing not yet implemented');
  },

  async publishToYouTube(accountData: any, postData: any, config: any) {
    // YouTube API implementation (placeholder)
    throw new Error('YouTube publishing not yet implemented');
  },

  async refreshToken(platform: string, refreshToken: string) {
    // Implement platform-specific token refresh
    switch (platform) {
      case 'facebook':
      case 'instagram':
        return await this.refreshFacebookToken(refreshToken);
      default:
        throw new Error(`Token refresh not implemented for ${platform}`);
    }
  },

  async refreshFacebookToken(refreshToken: string) {
    const config = strapi.config.get('plugin.social-integrations');
    const url = 'https://graph.facebook.com/v18.0/oauth/access_token';
    const response = await axios.get(url, {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: config.apiKeys.facebook,
        fb_exchange_token: refreshToken,
      },
    });

    return {
      accessToken: response.data.access_token,
      expiresAt: new Date(Date.now() + response.data.expires_in * 1000),
    };
  },

  async getAnalytics(platform: string, accountData: any, postId: string) {
    try {
      switch (platform) {
        case 'facebook':
          return await this.getFacebookAnalytics(accountData, postId);
        case 'instagram':
          return await this.getInstagramAnalytics(accountData, postId);
        case 'twitter':
          return await this.getTwitterAnalytics(accountData, postId);
        case 'linkedin':
          return await this.getLinkedInAnalytics(accountData, postId);
        default:
          throw new Error(`Analytics not supported for ${platform}`);
      }
    } catch (error: any) {
      strapi.log.error(`Failed to get analytics from ${platform}:`, error);
      throw error;
    }
  },

  async getFacebookAnalytics(accountData: any, postId: string) {
    const url = `https://graph.facebook.com/v18.0/${postId}`;
    const response = await axios.get(url, {
      params: {
        fields: 'likes.summary(true),comments.summary(true),shares',
        access_token: accountData.accessToken,
      },
    });

    return {
      likes: response.data.likes?.summary?.total_count || 0,
      comments: response.data.comments?.summary?.total_count || 0,
      shares: response.data.shares?.count || 0,
    };
  },

  async getInstagramAnalytics(accountData: any, postId: string) {
    const url = `https://graph.facebook.com/v18.0/${postId}`;
    const response = await axios.get(url, {
      params: {
        fields: 'like_count,comments_count',
        access_token: accountData.accessToken,
      },
    });

    return {
      likes: response.data.like_count || 0,
      comments: response.data.comments_count || 0,
      shares: 0, // Instagram doesn't provide share count through API
    };
  },

  async getTwitterAnalytics(accountData: any, postId: string) {
    const url = `https://api.twitter.com/2/tweets/${postId}`;
    const response = await axios.get(url, {
      params: {
        'tweet.fields': 'public_metrics',
      },
      headers: {
        Authorization: `Bearer ${accountData.accessToken}`,
      },
    });

    const metrics = response.data.data.public_metrics;
    return {
      likes: metrics.like_count || 0,
      comments: metrics.reply_count || 0,
      shares: metrics.retweet_count || 0,
    };
  },

  async getLinkedInAnalytics(accountData: any, postId: string) {
    // LinkedIn analytics implementation (placeholder)
    return {
      likes: 0,
      comments: 0,
      shares: 0,
    };
  },
});

export default platformService;
