module.exports = {
  apps: [{
    name: 'jerumed-nexus',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    cwd: '/var/www/vhosts/jerumed-nexus.ch/jerunexus',
    env: {
      NODE_ENV: 'production',
      PORT: 3007,
      HOSTNAME: '127.0.0.1'
    }
  }]
}
