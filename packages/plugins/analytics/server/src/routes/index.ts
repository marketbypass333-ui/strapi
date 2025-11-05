export default [
  {
    method: 'POST',
    path: '/collect',
    handler: 'analytics.collectNow',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/posts/:id',
    handler: 'analytics.getPostAnalytics',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/campaigns/:id',
    handler: 'analytics.getCampaignAnalytics',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/dashboard',
    handler: 'analytics.getDashboard',
    config: { policies: [], auth: false },
  },
];
