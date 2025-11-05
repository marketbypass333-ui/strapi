import type { Core } from '@strapi/strapi';

const postService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(params: any) {
    return await strapi.entityService.findMany('plugin::scheduler.social-post', params);
  },

  async findOne(id: number, params: any) {
    return await strapi.entityService.findOne('plugin::scheduler.social-post', id, params);
  },

  async create(data: any) {
    return await strapi.entityService.create('plugin::scheduler.social-post', { data });
  },

  async update(id: number, data: any) {
    return await strapi.entityService.update('plugin::scheduler.social-post', id, { data });
  },

  async delete(id: number) {
    return await strapi.entityService.delete('plugin::scheduler.social-post', id);
  },

  async bulkCreate(posts: any[]) {
    const createdPosts = [];
    for (const postData of posts) {
      const post = await this.create(postData);
      createdPosts.push(post);
    }
    return createdPosts;
  },

  async bulkUpdate(updates: Array<{ id: number; data: any }>) {
    const updatedPosts = [];
    for (const { id, data } of updates) {
      const post = await this.update(id, data);
      updatedPosts.push(post);
    }
    return updatedPosts;
  },

  async bulkDelete(ids: number[]) {
    const deletedPosts = [];
    for (const id of ids) {
      const post = await this.delete(id);
      deletedPosts.push(post);
    }
    return deletedPosts;
  },

  async getPostsByStatus(status: string, params: any = {}) {
    return await strapi.entityService.findMany('plugin::scheduler.social-post', {
      ...params,
      filters: {
        ...params.filters,
        status,
      },
    });
  },

  async getPostsByCampaign(campaignId: number, params: any = {}) {
    return await strapi.entityService.findMany('plugin::scheduler.social-post', {
      ...params,
      filters: {
        ...params.filters,
        campaign: campaignId,
      },
    });
  },
});

export default postService;
