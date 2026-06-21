// API tests using Nightwatch's built-in HTTP request support.
// These run against a REST endpoint (no browser session needed).
const https = require('https');

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = https.request(
      {
        hostname: (process.env.API_HOST || 'reqres.in'),
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.API_KEY || 'reqres-free-v1',
        },
      },
      (res) => {
        let chunks = '';
        res.on('data', (c) => (chunks += c));
        res.on('end', () =>
          resolve({ status: res.statusCode, body: chunks ? JSON.parse(chunks) : {} }),
        );
      },
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

module.exports = {
  '@tags': ['api'],

  'GET /users returns a paginated list': async function (browser) {
    const res = await request('GET', '/api/users?page=2');
    browser.assert.equal(res.status, 200);
    browser.assert.equal(res.body.page, 2);
    browser.assert.ok(Array.isArray(res.body.data), 'data is an array');
    browser.assert.ok(res.body.data.length > 0, 'page has users');
  },

  'GET /users/:id returns a single user': async function (browser) {
    const res = await request('GET', '/api/users/2');
    browser.assert.equal(res.status, 200);
    browser.assert.equal(res.body.data.id, 2);
    browser.assert.ok(res.body.data.email.includes('@'), 'email looks valid');
  },

  'POST /users creates a user and echoes fields': async function (browser) {
    const res = await request('POST', '/api/users', {
      name: 'morpheus',
      job: 'leader',
    });
    browser.assert.equal(res.status, 201);
    browser.assert.equal(res.body.name, 'morpheus');
    browser.assert.ok(res.body.id, 'response has an id');
  },

  'GET unknown user returns 404': async function (browser) {
    const res = await request('GET', '/api/users/23');
    browser.assert.equal(res.status, 404);
  },
};
