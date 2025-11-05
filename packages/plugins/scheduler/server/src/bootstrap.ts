import type { Core } from '@strapi/strapi';
import cron from 'node-cron';

const bootstrap = ({ strapi }: { strapi: Core.Strapi }) => {
  // Schedule job to run every minute to check for posts to publish
  cron.schedule('* * * * *', async () => {
    try {
      const schedulerService = strapi.plugin('scheduler').service('scheduler');
      await schedulerService.processScheduledPosts();
    } catch (error) {
      strapi.log.error('Error processing scheduled posts:', error);
    }
  });

  strapi.log.info('Scheduler plugin initialized with cron jobs');
};

export default bootstrap;
