import type { Core } from '@strapi/strapi';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // Register plugin
  strapi.log.info('Social Integrations plugin registered');
};

export default register;
