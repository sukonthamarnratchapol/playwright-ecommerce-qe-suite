import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },  // Ramp up to 5 virtual users
    { duration: '20s', target: 5 },  // Stay at 5 virtual users
    { duration: '10s', target: 0 },  // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1500'], // 95% of requests must complete below 1.5s
    http_req_failed: ['rate<0.01'],    // Error rate must be under 1%
  },
};

export default function () {
  const res = http.get('https://automationexercise.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'responseCode in JSON is 200': (r) => JSON.parse(r.body).responseCode === 200,
  });

  sleep(1);
}
