import fs from 'fs';
try {
  await import('./index.js');
} catch (e) {
  fs.writeFileSync('error_trace.txt', String(e.stack));
}
