import express from 'express';
import { handler as ssrHandler } from './dist/server/entry.mjs';

const app = express();
// Change this based on your astro.config.mjs, `base` option.
// They should match. The default value is "/".
const base = '/';
app.use(base, express.static('dist/client/'));
app.use(ssrHandler);

// Port comes from the environment so the server does not need an uncommitted
// local edit to run where nginx expects it. The default matches the existing
// nginx upstream on this host.
const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`Server started on port ${port}`));
