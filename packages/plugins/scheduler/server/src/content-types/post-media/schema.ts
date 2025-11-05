export default {
  kind: 'collectionType',
  collectionName: 'post_media',
  info: {
    singularName: 'post-media',
    pluralName: 'post-media',
    displayName: 'Post Media',
    description: 'Media files attached to social posts',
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
    name: {
      type: 'string',
      required: true,
    },
    mediaType: {
      type: 'enumeration',
      enum: ['image', 'video', 'gif', 'document'],
      required: true,
    },
    url: {
      type: 'string',
      required: true,
    },
    altText: {
      type: 'string',
      required: false,
    },
    size: {
      type: 'integer',
      required: false,
    },
    mimeType: {
      type: 'string',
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
  },
};
