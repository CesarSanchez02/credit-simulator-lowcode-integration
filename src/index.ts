import { handleRoutes } from './router/worker.router';

export default {
  async fetch(request: Request): Promise<Response> {
    return handleRoutes(request);
  },
};
