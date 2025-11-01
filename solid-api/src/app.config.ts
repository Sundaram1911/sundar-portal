export default () => ({
    environment: process.env.NODE_ENV || 'development',
    database: {
        host: process.env.DEFAULT_DATABASE_HOST,
        port: parseInt(process.env.DEFAULT_DATABASE_PORT, 10) || 5432
    }
});
