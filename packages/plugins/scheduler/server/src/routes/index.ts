export default [
  // Post CRUD routes
  {
    method: 'GET',
    path: '/posts',
    handler: 'post.find',
    config: { policies: [], auth: false },
  },
  {
    method: 'GET',
    path: '/posts/:id',
    handler: 'post.findOne',
    config: { policies: [], auth: false },
  },
  {
    method: 'POST',
    path: '/posts',
    handler: 'post.create',
    config: { policies: [], auth: false },
  },
  {
    method: 'PUT',
    path: '/posts/:id',
    handler: 'post.update',
    config: { policies: [], auth: false },
  },
  {
    method: 'DELETE',
    path: '/posts/:id',
    handler: 'post.delete',
    config: { policies: [], auth: false },
  },
  
  // Bulk operations
  {
    method: 'POST',
    path: '/posts/bulk',
    handler: 'post.bulkCreate',
    config: { policies: [], auth: false },
  },
  {
    method: 'PUT',
    path: '/posts/bulk',
    handler: 'post.bulkUpdate',
    config: { policies: [], auth: false },
  },
  {
    method: 'DELETE',
    path: '/posts/bulk',
    handler: 'post.bulkDelete',
    config: { policies: [], auth: false },
  },
  
  // Scheduler routes
  {
    method: 'POST',
    path: '/posts/:id/schedule',
    handler: 'scheduler.schedulePost',
    config: { policies: [], auth: false },
  },
  {
    method: 'POST',
    path: '/posts/:id/publish',
    handler: 'scheduler.publishNow',
    config: { policies: [], auth: false },
  },
  {
    method: 'POST',
    path: '/posts/:id/cancel',
    handler: 'scheduler.cancelSchedule',
    config: { policies: [], auth: false },
  },
  {
    method: 'POST',
    path: '/process-scheduled',
    handler: 'scheduler.processScheduled',
    config: { policies: [], auth: false },
  },
];
