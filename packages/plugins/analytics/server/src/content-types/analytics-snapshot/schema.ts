export default {
  kind: 'collectionType',
  collectionName: 'analytics_snapshots',
  info: {
    singularName: 'analytics-snapshot',
    pluralName: 'analytics-snapshots',
    displayName: 'Analytics Snapshot',
    description: 'Performance metrics snapshots for social media posts',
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
    post: {
      type: 'relation',
      relation: 'manyToOne',
      target: 'plugin::scheduler.social-post',
      required: true,
    },
    platform: {
      type: 'enumeration',
      enum: ['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'youtube'],
      required: true,
    },
    platformPostId: {
      type: 'string',
      required: true,
    },
    likes: {
      type: 'integer',
      default: 0,
    },
    comments: {
      type: 'integer',
      default: 0,
    },
    shares: {
      type: 'integer',
      default: 0,
    },
    views: {
      type: 'integer',
      default: 0,
    },
    clicks: {
      type: 'integer',
      default: 0,
    },
    reach: {
      type: 'integer',
      default: 0,
    },
    impressions: {
      type: 'integer',
      default: 0,
    },
    engagementRate: {
      type: 'float',
      default: 0,
    },
    metadata: {
      type: 'json',
      required: false,
    },
    collectedAt: {
      type: 'datetime',
      required: true,
    },
  },
};
