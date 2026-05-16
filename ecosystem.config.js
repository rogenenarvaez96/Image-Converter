module.exports = {
  apps: [
    {
      name: 'image-converter-api',
      script: 'index.js',
      cwd: './server',
      instances: 'max', // Scale across all available CPU cores
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development',
        PORT: 5000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      }
    }
  ]
};
