import type { Core } from '@strapi/strapi';

const schedulerController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async schedulePost(ctx: any) {
    const { id } = ctx.params;
    const { scheduledAt, timezone } = ctx.request.body;
    
    try {
      const post = await strapi
        .plugin('scheduler')
        .service('scheduler')
        .schedulePost(id, new Date(scheduledAt), timezone);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async publishNow(ctx: any) {
    const { id } = ctx.params;
    
    try {
      const result = await strapi
        .plugin('scheduler')
        .service('scheduler')
        .publishPost(id);
      ctx.body = { success: true, result };
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async cancelSchedule(ctx: any) {
    const { id } = ctx.params;
    
    try {
      const post = await strapi
        .plugin('scheduler')
        .service('scheduler')
        .cancelScheduledPost(id);
      ctx.body = post;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async processScheduled(ctx: any) {
    try {
      await strapi
        .plugin('scheduler')
        .service('scheduler')
        .processScheduledPosts();
      ctx.body = { success: true, message: 'Scheduled posts processed' };
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },
});

export default schedulerController;
