import { isCardRequest, serveCard } from "./src/edge/cover";
import {recordMarketingEvent} from './src/edge/marketing-analytics';
import {serveMarketingPage} from './src/edge/marketing-cache';

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (url.pathname === '/api/marketing-event') {
      return recordMarketingEvent(request, url, env.MARKETING_ANALYTICS);
    }
    if (env.IMAGES && isCardRequest(request)) {
      return serveCard(request, env.IMAGES, context, async source => {
        const {default: handler} = await import('./.open-next/worker.js');
        return handler.fetch(source, env, context);
      });
    }
    return serveMarketingPage({
      request,
      version: env.CF_VERSION_METADATA?.id,
      cache: await caches.open('whatflow-public-pages'),
      context,
      render: async () => {
        // OpenNext generates this module at build time. Loading it only on a
        // miss/bypass keeps cached page requests out of the Next/Payload runtime.
        const {default: handler} = await import('./.open-next/worker.js');
        return handler.fetch(request, env, context);
      },
    });
  },
} satisfies ExportedHandler<CloudflareEnv>;
