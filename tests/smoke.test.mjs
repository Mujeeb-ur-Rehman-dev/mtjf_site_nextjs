import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import nextConfig from '../next.config.mjs';
import robots from '../src/app/robots.js';

test('next.config.mjs restricts remotePatterns without wildcard **', () => {
  const patterns = nextConfig.images?.remotePatterns || [];
  assert.ok(patterns.length > 0, 'remotePatterns should not be empty');
  for (const p of patterns) {
    assert.notEqual(p.hostname, '**', 'wildcard ** hostname must not be allowed');
    assert.equal(p.protocol, 'https', 'only https protocol should be allowed');
  }
});

test('robots.js disallows internal test and checkout routes', () => {
  const config = robots();
  const disallow = config.rules?.[0]?.disallow || [];
  for (const route of ['/checkout', '/test-checkout', '/test_bot', '/donor-login']) {
    assert.ok(disallow.includes(route), `robots.js should disallow ${route}`);
  }
  assert.ok(config.sitemap?.endsWith('/sitemap.xml'));
});

test('test/debug routes are gated in production', () => {
  const testPages = [
    'src/app/test_bot/page.js',
    'src/app/test-checkout/page.js',
    'src/app/test-checkout-b/page.js',
    'src/app/test_checkout_b/page.js',
    'src/app/testinfo/page.js',
    'src/app/new_footer/page.js',
  ];
  for (const file of testPages) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(content.includes('notFound()'), `${file} must call notFound() in production`);
  }
});
