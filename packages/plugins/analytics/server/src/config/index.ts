export default {
  default: {
    collectionInterval: 6 * 60 * 60 * 1000, // 6 hours
    retentionDays: 90, // Keep analytics data for 90 days
  },
  validator: () => {},
};
