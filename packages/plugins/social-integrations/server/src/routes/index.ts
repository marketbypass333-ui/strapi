export default [
  {
    method: 'GET',
    path: '/social-accounts',
    handler: 'social-account.find',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'GET',
    path: '/social-accounts/:id',
    handler: 'social-account.findOne',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'POST',
    path: '/social-accounts',
    handler: 'social-account.create',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'PUT',
    path: '/social-accounts/:id',
    handler: 'social-account.update',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'DELETE',
    path: '/social-accounts/:id',
    handler: 'social-account.delete',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'GET',
    path: '/social-accounts/:id/validate',
    handler: 'social-account.validateToken',
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: 'POST',
    path: '/social-accounts/:id/refresh',
    handler: 'social-account.refreshToken',
    config: {
      policies: [],
      auth: false,
    },
  },
];
