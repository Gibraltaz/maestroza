import type { MtzApiCatalog  } from './api.ts';

import authRouteGroup from './routes/auth/index.js';
import utilRouteGroup from './routes/util/index.js';


const apiV1: MtzApiCatalog = {
  version: 1,
  routes: [
    authRouteGroup,
    utilRouteGroup
  ]
};

export { apiV1 };
