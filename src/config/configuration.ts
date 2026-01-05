const configuration = () => ({
    port: Number.parseInt(process.env.PORT || '3000', 10),
    redis:{
        host: process.env.REDIS_HOST || 'localhost',
        port: Number.parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || '',
    },
    jwt:{
        jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
        jwtExpiration: process.env.JWT_EXPIRATION || '1h'
    },
    rateLimiting:{
        defaultLimit: Number.parseInt(process.env.DEFAULT_RATE_LIMIT || '100', 10),
        windowSeconds: Number.parseInt(process.env.DEFAULT_WINDOW_SECONDS || '3600', 10),
    }
});

export default configuration;


