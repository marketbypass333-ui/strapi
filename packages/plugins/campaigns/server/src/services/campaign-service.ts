import type { Core } from '@strapi/strapi';

const campaignService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(params: any) {
    return await strapi.entityService.findMany('plugin::campaigns.campaign', params);
  },

  async findOne(id: number, params: any) {
    return await strapi.entityService.findOne('plugin::campaigns.campaign', id, params);
  },

  async create(data: any) {
    return await strapi.entityService.create('plugin::campaigns.campaign', { data });
  },

  async update(id: number, data: any) {
    return await strapi.entityService.update('plugin::campaigns.campaign', id, { data });
  },

  async delete(id: number) {
    return await strapi.entityService.delete('plugin::campaigns.campaign', id);
  },

  async getCampaignPosts(campaignId: number) {
    const posts = await strapi.entityService.findMany('plugin::scheduler.social-post', {
      filters: {
        campaign: campaignId,
      },
      populate: ['socialAccounts', 'media', 'user'],
    });
    return posts;
  },

  async getCampaignMetrics(campaignId: number) {
    const posts: any = await this.getCampaignPosts(campaignId);

    const metrics = {
      totalPosts: posts.length,
      publishedPosts: 0,
      scheduledPosts: 0,
      failedPosts: 0,
      draftPosts: 0,
    };

    posts.forEach((post: any) => {
      switch (post.status) {
        case 'published':
          metrics.publishedPosts++;
          break;
        case 'scheduled':
          metrics.scheduledPosts++;
          break;
        case 'failed':
          metrics.failedPosts++;
          break;
        case 'draft':
          metrics.draftPosts++;
          break;
      }
    });

    return metrics;
  },
});

export default campaignService;
