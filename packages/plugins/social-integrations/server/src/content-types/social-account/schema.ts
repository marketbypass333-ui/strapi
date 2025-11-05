export default {
  kind: 'collectionType',
  collectionName: 'social_accounts',
  info: {
    singularName: 'social-account',
    pluralName: 'social-accounts',
    displayName: 'Social Account',
    description: 'Connected social media accounts',
  },
  options: {
    draftAndPublish: false,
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
    platform: {
      type: 'enumeration',
      enum: ['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'youtube'],
      required: true,
    },
    accountName: {
      type: 'string',
      required: true,
    },
    accountId: {
      type: 'string',
      required: true,
    },
    accessToken: {
      type: 'text',
      private: true,
      required: false,
    },
    refreshToken: {
      type: 'text',
      private: true,
      required: false,
    },
    tokenExpiry: {
      type: 'datetime',
      required: false,
    },
    isActive: {
      type: 'boolean',
      default: true,
    },
    metadata: {
      type: 'json',
      required: false,
    },
    lastSync: {
      type: 'datetime',
      required: false,
    },
    user: {
      type: 'relation',
      relation: 'manyToOne',
      target: 'plugin::users-permissions.user',
    },
  },
};
