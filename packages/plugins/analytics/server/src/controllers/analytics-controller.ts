import type { Core } from '@strapi/strapi';

const analyticsController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async collectNow(ctx: any) {
    try {
      await strapi.plugin('analytics').service('analytics').collectAnalytics();
      ctx.body = { success: true, message: 'Analytics collection started' };
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async getPostAnalytics(ctx: any) {
    const { id } = ctx.params;
    try {
      const analytics = await strapi
        .plugin('analytics')
        .service('analytics')
        .getPostAnalytics(id);
      ctx.body = analytics;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async getCampaignAnalytics(ctx: any) {
    const { id } = ctx.params;
    try {
      const analytics = await strapi
        .plugin('analytics')
        .service('analytics')
        .getCampaignAnalytics(id);
      ctx.body = analytics;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },

  async getDashboard(ctx: any) {
    const { startDate, endDate } = ctx.query;
    
    try {
      const dateRange = {
        start: startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        end: endDate ? new Date(endDate) : new Date(),
      };

      const metrics = await strapi
        .plugin('analytics')
        .service('analytics')
        .getDashboardMetrics(dateRange);
      ctx.body = metrics;
    } catch (error: any) {
      ctx.throw(500, error);
    }
  },
});

export default analyticsController;
