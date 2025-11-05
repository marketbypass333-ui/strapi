import type { Core } from '@strapi/strapi';

const socialAccountService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async find(params: any) {
    return await strapi.entityService.findMany(
      'plugin::social-integrations.social-account',
      params
    );
  },

  async findOne(id: number, params: any) {
    return await strapi.entityService.findOne(
      'plugin::social-integrations.social-account',
      id,
      params
    );
  },

  async create(data: any) {
    return await strapi.entityService.create(
      'plugin::social-integrations.social-account',
      { data }
    );
  },

  async update(id: number, data: any) {
    return await strapi.entityService.update(
      'plugin::social-integrations.social-account',
      id,
      { data }
    );
  },

  async delete(id: number) {
    return await strapi.entityService.delete(
      'plugin::social-integrations.social-account',
      id
    );
  },

  async validateToken(accountId: number) {
    const account = await this.findOne(accountId, {});
    if (!account) {
      throw new Error('Account not found');
    }

    // Check if token is expired
    if (account.tokenExpiry && new Date(account.tokenExpiry) < new Date()) {
      await this.update(accountId, { isActive: false });
      return false;
    }

    return true;
  },

  async refreshAccessToken(accountId: number) {
    const account = await this.findOne(accountId, {});
    if (!account || !account.refreshToken) {
      throw new Error('Cannot refresh token');
    }

    // Implement platform-specific token refresh logic
    const platformService = strapi.plugin('social-integrations').service('platform');
    const newTokenData = await platformService.refreshToken(account.platform, account.refreshToken);

    return await this.update(accountId, {
      accessToken: newTokenData.accessToken,
      tokenExpiry: newTokenData.expiresAt,
    });
  },
});

export default socialAccountService;
