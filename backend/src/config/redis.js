const { createClient }  = require('redis');
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'spectacular-perfect-hypersoft-50711.db.redis.io',
        port: 17142
    }
});

module.exports = redisClient;