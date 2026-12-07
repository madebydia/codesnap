// Manual check: renders a sample snippet to /tmp/codesnap-check.png.
// Run with `npm run check`, then eyeball the PNG (dimensions, clipping, scaling).
import { snap } from '../codesnap.mjs';

await snap('const x = 1;', '/tmp/codesnap-check.png', { preset: 'og' });
console.log('Wrote /tmp/codesnap-check.png');
