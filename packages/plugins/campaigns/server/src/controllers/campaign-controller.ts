import type { Core } from '@strapi/strapi';

const campaignController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(ctx: any) {
    try {
      const campaigns = await strapi.plugin('campaigns').service('campaign').find(ctx.query);
      ctx.body = campaigns;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async findOne(ctx: any) {
    const { id } = ctx.params;
    try {
      const campaign = await strapi.plugin('campaigns').service('campaign').findOne(id, ctx.query);
      ctx.body = campaign;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async create(ctx: any) {
    try {
      const campaign = await strapi.plugin('campaigns').service('campaign').create(ctx.request.body);
      ctx.body = campaign;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async update(ctx: any) {
    const { id } = ctx.params;
    try {
      const campaign = await strapi.plugin('campaigns').service('campaign').update(id, ctx.request.body);
      ctx.body = campaign;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async delete(ctx: any) {
    const { id } = ctx.params;
    try {
      const campaign = await strapi.plugin('campaigns').service('campaign').delete(id);
      ctx.body = campaign;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async getPosts(ctx: any) {
    const { id } = ctx.params;
    try {
      const posts = await strapi.plugin('campaigns').service('campaign').getCampaignPosts(id);
      ctx.body = posts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async getMetrics(ctx: any) {
    const { id } = ctx.params;
    try {
      const metrics = await strapi.plugin('campaigns').service('campaign').getCampaignMetrics(id);
      ctx.body = metrics;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },
});

export default campaignController;
