import type { Core } from '@strapi/strapi';
import cron from 'node-cron';

const bootstrap = ({ strapi }: { strapi: Core.Strapi }) => {
  // Schedule analytics collection every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    try {
      const analyticsService = strapi.plugin('analytics').service('analytics');
      await analyticsService.collectAnalytics();
    } catch (error) {
      strapi.log.error('Error collecting analytics:', error);
    }
  });

  strapi.log.info('Analytics plugin initialized with cron jobs');
};

export default bootstrap;
