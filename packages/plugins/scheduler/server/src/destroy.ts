import type { Core } from '@strapi/strapi';

const destroy = ({ strapi }: { strapi: Core.Strapi }) => {
  strapi.log.info('Scheduler plugin destroyed');
};

export default destroy;
