module.exports = {
  apps: [{
    name: 'petstore-ai',
    script: 'server.js',
    cwd: './backend',
    env: {
      NODE_ENV: 'production',
      PORT: 3001,
      DOMAIN: 'www.getpackedout.com'
    },
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    max_memory_restart: '500M',
    error_file: '../logs/err.log',
    out_file: '../logs/out.log',
    merge_logs: true
  }]
};