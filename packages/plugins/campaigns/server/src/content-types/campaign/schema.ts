export default {
  kind: 'collectionType',
  collectionName: 'campaigns',
  info: {
    singularName: 'campaign',
    pluralName: 'campaigns',
    displayName: 'Campaign',
    description: 'Marketing campaigns grouping social media posts',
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
    name: {
      type: 'string',
      required: true,
      unique: true,
    },
    description: {
      type: 'text',
      required: false,
    },
    status: {
      type: 'enumeration',
      enum: ['draft', 'active', 'paused', 'completed', 'archived'],
      default: 'draft',
      required: true,
    },
    startDate: {
      type: 'datetime',
      required: false,
    },
    endDate: {
      type: 'datetime',
      required: false,
    },
    budget: {
      type: 'decimal',
      required: false,
    },
    goals: {
      type: 'json',
      required: false,
    },
    tags: {
      type: 'json',
      required: false,
    },
    metadata: {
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
