// k6 smoke load test. Run: k6 run -e BASE_URL=http://localhost:3000 k6-smoke.js
// Replace the endpoints with flows from your behaviors. No secrets in this file.
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 },
    { duration: '30s', target: 10 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],      // under 1% errors
    http_req_duration: ['p(95)<800'],    // adjust to your spec target (ms)
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const res = http.get(`${BASE}/api/health`);
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
