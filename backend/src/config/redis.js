const { createClient }  = require('redis');
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'painstaking-guide-commodious-24749.db.redis.io',
        port: 14144
    }
});

module.exports = redisClient;