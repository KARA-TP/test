const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // تخطي العناوين الداخلية وغير IPv4
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return 'localhost';
}

const ip = getLocalIP();
console.log('🌐 Local IP Address:', ip);
console.log('📱 Update API_BASE_URL in src/config/api.js to: http://' + ip + ':3000');
console.log('');
console.log('Or run:');
console.log(`sed -i "s|http://.*:3000|http://${ip}:3000|" src/config/api.js`);
