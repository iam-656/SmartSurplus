// k6 stress test: ramp until something breaks. Test environment only.
// Run: k6 run -e BASE_URL=https://your-test-env k6-stress.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 20 },
    { duration: '2m', target: 50 },
    { duration: '2m', target: 100 },
    { duration: '2m', target: 200 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000'],
  },
};

const BASE = __ENV.BASE_URL;

export function setup() {
  if (!BASE) throw new Error('Set BASE_URL to a TEST environment (never production).');
}

export default function () {
  const res = http.get(`${BASE}/api/health`);
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(Math.random() * 2);
}
