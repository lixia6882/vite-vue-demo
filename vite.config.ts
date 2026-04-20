import { fileURLToPath, URL } from 'node:url';

import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import vueDevTools from 'vite-plugin-vue-devtools';
import viteCompression from 'vite-plugin-compression';
import visualizer from 'rollup-plugin-visualizer';

//自定义预加载插件
import { prefetchLazyPlugin } from './src/plugin/prefetchLazyPlugin';

//按需引入
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载当前模式（development/production）的环境变量
  const env = loadEnv(mode, process.cwd(), '');
  //console.log('env===', env);
  return {
    base: env.VITE_PREFIX_PATH,
    plugins: [
      vue(),
      vueJsx(),
      vueDevTools(),

      //Gzip压缩
      // viteCompression({
      //   verbose: true,
      //   disable: false,
      //   threshold: 10240,
      //   algorithm: 'gzip',
      //   ext: '.gz',
      // }),

      //BrotliCompress压缩
      // viteCompression({
      //   verbose: true,
      //   disable: false,
      //   threshold: 10240,
      //   algorithm: 'brotliCompress',
      //   ext: '.br',
      // }),

      //visualizer 依赖关系分析图谱
      // visualizer({
      //   open: true,
      //   gzipSize: true,
      //   brotliSize: true,
      //   template:'network'
      // }),

      AutoImport({
        resolvers: [ElementPlusResolver()],
        imports: ['vue'],
      }),
      Components({
        resolvers: [ElementPlusResolver()],
      }),

      // prefetchLazyPlugin([
      //   'src/views/AboutView.vue',
      //   'src/views/BboutView.vue',
      //   'src/views/CboutView.vue',
      //   'src/views/DboutView.vue',
      // ]),
      prefetchLazyPlugin(
        ['AboutView', 'BboutView', 'CboutView', 'DboutView'],
        env.VITE_PREFIX_PATH,
      ),
    ],
    server: {
      open: true,
      host: '0.0.0.0',
      proxy: {
        '/api': {
          target: process.env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/admin/, ''),
        },
      },
    },

    build: {
      rollupOptions: {
        output: {
          // manualChunks:{
          //   vue:['vue','vue-router','pinia']
          // }
          manualChunks(id) {
            // console.log("id=====",id)
            //把第三方的库进行拆包分包打包
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[1].toString();
            }
            // if (id.includes('node_modules/element-plus')) {
            //   return 'element-plus';
            // }
            // if (id.includes('node_modules/axios')) {
            //   return 'axios';
            // }
            // if (id.includes('node_modules/echarts')) {
            //   return 'echarts';
            // }
          },
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.names[0].endsWith('.css')) {
              return 'css/[name]-[hash].[ext]';
            }
            return 'img/[name]-[hash].[ext]';
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});
