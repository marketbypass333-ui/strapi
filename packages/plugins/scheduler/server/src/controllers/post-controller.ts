import type { Core } from '@strapi/strapi';

const postController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(ctx: any) {
    try {
      const posts = await strapi.plugin('scheduler').service('post').find(ctx.query);
      ctx.body = posts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async findOne(ctx: any) {
    const { id } = ctx.params;
    try {
      const post = await strapi.plugin('scheduler').service('post').findOne(id, ctx.query);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async create(ctx: any) {
    try {
      const post = await strapi.plugin('scheduler').service('post').create(ctx.request.body);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async update(ctx: any) {
    const { id } = ctx.params;
    try {
      const post = await strapi.plugin('scheduler').service('post').update(id, ctx.request.body);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async delete(ctx: any) {
    const { id } = ctx.params;
    try {
      const post = await strapi.plugin('scheduler').service('post').delete(id);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async bulkCreate(ctx: any) {
    try {
      const posts = await strapi.plugin('scheduler').service('post').bulkCreate(ctx.request.body);
      ctx.body = posts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async bulkUpdate(ctx: any) {
    try {
      const posts = await strapi.plugin('scheduler').service('post').bulkUpdate(ctx.request.body);
      ctx.body = posts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async bulkDelete(ctx: any) {
    try {
      const posts = await strapi.plugin('scheduler').service('post').bulkDelete(ctx.request.body);
      ctx.body = posts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },
});

export default postController;
