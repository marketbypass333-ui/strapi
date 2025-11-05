import type { Core } from '@strapi/strapi';

const schedulerService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async processScheduledPosts() {
    const now = new Date();
    
    // Find posts that are scheduled and due to be published
    const posts = await strapi.entityService.findMany('plugin::scheduler.social-post', {
      filters: {
        status: 'scheduled',
        scheduledAt: {
          $lte: now,
        },
      },
      populate: ['socialAccounts', 'media', 'user'],
    });

    if (!posts || posts.length === 0) {
      return;
    }

    strapi.log.info(`Processing ${posts.length} scheduled posts`);

    for (const post of posts) {
      try {
        await this.publishPost(post.id);
      } catch (error: any) {
        strapi.log.error(`Failed to publish post ${post.id}:`, error);
      }
    }
  },

  async publishPost(postId: number) {
    const post: any = await strapi.entityService.findOne('plugin::scheduler.social-post', postId, {
      populate: ['socialAccounts', 'media'],
    });

    if (!post) {
      throw new Error('Post not found');
    }

    // Update status to publishing
    await strapi.entityService.update('plugin::scheduler.social-post', postId, {
      data: { status: 'publishing' },
    });

    const platformService = strapi.plugin('social-integrations').service('platform');
    const config = strapi.config.get('plugin.scheduler');
    const results: any = {};
    let hasError = false;

    // Publish to each selected social account
    for (const account of post.socialAccounts) {
      try {
        const result = await platformService.publishPost(account.platform, account, {
          content: post.content,
          mediaUrl: post.media && post.media.length > 0 ? post.media[0].url : null,
        });

        results[account.platform] = {
          success: true,
          postId: result.id || result.post_id,
        };
      } catch (error: any) {
        hasError = true;
        results[account.platform] = {
          success: false,
          error: error.message,
        };

        // Check if it's an auth error
        if (error.response?.status === 401 || error.response?.status === 403) {
          await strapi.plugin('social-integrations')
            .service('social-account')
            .update(account.id, { isActive: false });
        }
      }
    }

    // Update post status based on results
    if (hasError) {
      const retryCount = post.retryCount || 0;
      
      if (retryCount < config.maxRetries) {
        // Schedule for retry
        await strapi.entityService.update('plugin::scheduler.social-post', postId, {
          data: {
            status: 'scheduled',
            retryCount: retryCount + 1,
            lastRetryAt: new Date(),
            errorMessage: JSON.stringify(results),
            scheduledAt: new Date(Date.now() + config.retryDelay),
          },
        });
      } else {
        // Max retries reached, mark as failed
        await strapi.entityService.update('plugin::scheduler.social-post', postId, {
          data: {
            status: 'failed',
            errorMessage: JSON.stringify(results),
            platformPostIds: results,
          },
        });
      }
    } else {
      // All platforms published successfully
      await strapi.entityService.update('plugin::scheduler.social-post', postId, {
        data: {
          status: 'published',
          publishedAt: new Date(),
          platformPostIds: results,
        },
      });
    }

    return results;
  },

  async schedulePost(postId: number, scheduledAt: Date, timezone: string) {
    return await strapi.entityService.update('plugin::scheduler.social-post', postId, {
      data: {
        status: 'scheduled',
        scheduledAt,
        timezone,
      },
    });
  },

  async cancelScheduledPost(postId: number) {
    return await strapi.entityService.update('plugin::scheduler.social-post', postId, {
      data: {
        status: 'draft',
        scheduledAt: null,
      },
    });
  },
});

export default schedulerService;
