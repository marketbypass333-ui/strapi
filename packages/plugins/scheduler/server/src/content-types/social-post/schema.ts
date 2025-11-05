export default {
  kind: 'collectionType',
  collectionName: 'social_posts',
  info: {
    singularName: 'social-post',
    pluralName: 'social-posts',
    displayName: 'Social Post',
    description: 'Social media posts for scheduling and publishing',
  },
  options: {
    draftAndPublish: true,
  },
  pluginOptions: {
    'content-manager': {
      visible: true,
    },
    'content-type-builder': {
      visible: false,
    },
  },
  attributes: {
    title: {
      type: 'string',
      required: true,
    },
    content: {
      type: 'text',
      required: true,
    },
    status: {
      type: 'enumeration',
      enum: ['draft', 'scheduled', 'publishing', 'published', 'failed'],
      default: 'draft',
      required: true,
    },
    scheduledAt: {
      type: 'datetime',
      required: false,
    },
    publishedAt: {
      type: 'datetime',
      required: false,
    },
    timezone: {
      type: 'string',
      default: 'UTC',
    },
    socialAccounts: {
      type: 'relation',
      relation: 'manyToMany',
      target: 'plugin::social-integrations.social-account',
    },
    media: {
      type: 'relation',
      relation: 'oneToMany',
      target: 'plugin::scheduler.post-media',
    },
    campaign: {
      type: 'relation',
      relation: 'manyToOne',
      target: 'plugin::campaigns.campaign',
    },
    metadata: {
      type: 'json',
      required: false,
    },
    errorMessage: {
      type: 'text',
      required: false,
    },
    retryCount: {
      type: 'integer',
      default: 0,
    },
    lastRetryAt: {
      type: 'datetime',
      required: false,
    },
    platformPostIds: {
      type: 'json',
      required: false,
    },
    user: {
      type: 'relation',
      relation: 'manyToOne',
      target: 'plugin::users-permissions.user',
    },
  },
};
