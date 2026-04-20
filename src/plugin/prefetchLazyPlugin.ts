import type { Plugin } from 'vite';

const scriptArrs: string[] = [];

interface ChunkInfo {
  type: 'chunk';
  name?: string;
  fileName: string;
}

export const prefetchLazyPlugin = (paths: string[], prefix: string): Plugin => {
  return {
    name: 'vite-plugin-prefetch-lazy',
    generateBundle(_, bundle) {
      scriptArrs.length = 0;

      Object.values(bundle).forEach((item) => {
        if (item.type === 'chunk') {
          const chunk = item as ChunkInfo;

          if (chunk.name && paths.includes(chunk.name)) {
            scriptArrs.push(`${prefix}${chunk.fileName}`);
          }
        }
      });
    },

    transformIndexHtml() {
      return scriptArrs.map((href) => ({
        tag: 'link',
        attrs: {
          href,
          rel: 'prefetch',
          as: 'script',
        },
        injectTo: 'head' as const,
      }));
    },
  };
};
