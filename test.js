const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/data/governance/audits',
  method: 'GET',
};

const req = http.request(options, res => {
  let body = '';
  res.on('data', d => {
    body += d;
  });
  res.on('end', () => {
    console.log(`statusCode: ${res.statusCode}`);
    console.log(JSON.parse(body));
  });
});

req.on('error', error => {
  console.error(error);
});

req.end();
