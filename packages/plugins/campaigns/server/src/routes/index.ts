export default [
  {
    method: 'GET',
    path: '/campaigns',
    handler: 'campaign.find',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/campaigns/:id',
    handler: 'campaign.findOne',
    config: { policies: [], auth: false },
  },
  {
    method: 'POST',
    path: '/campaigns',
    handler: 'campaign.create',
    config: { policies: [], auth: false },
  },
  {
    method: 'PUT',
    path: '/campaigns/:id',
    handler: 'campaign.update',
    config: { policies: [], auth: false },
  },
  {
    method: 'DELETE',
    path: '/campaigns/:id',
    handler: 'campaign.delete',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/campaigns/:id/posts',
    handler: 'campaign.getPosts',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/campaigns/:id/metrics',
    handler: 'campaign.getMetrics',
    config: { policies: [], auth: false },
  },
];
