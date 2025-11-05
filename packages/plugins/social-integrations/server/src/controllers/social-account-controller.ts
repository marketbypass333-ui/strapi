import type { Core } from '@strapi/strapi';

const socialAccountController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(ctx: any) {
    try {
      const accounts = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .find(ctx.query);
      ctx.body = accounts;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async findOne(ctx: any) {
    const { id } = ctx.params;
    try {
      const account = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .findOne(id, ctx.query);
      ctx.body = account;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async create(ctx: any) {
    try {
      const account = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .create(ctx.request.body);
      ctx.body = account;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async update(ctx: any) {
    const { id } = ctx.params;
    try {
      const account = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .update(id, ctx.request.body);
      ctx.body = account;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async delete(ctx: any) {
    const { id } = ctx.params;
    try {
      const account = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .delete(id);
      ctx.body = account;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async validateToken(ctx: any) {
    const { id } = ctx.params;
    try {
      const isValid = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .validateToken(id);
      ctx.body = { valid: isValid };
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async refreshToken(ctx: any) {
    const { id } = ctx.params;
    try {
      const account = await strapi
        .plugin('social-integrations')
        .service('social-account')
        .refreshAccessToken(id);
      ctx.body = account;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },
});

export default socialAccountController;
