// PC 테스트용: 모든 코드·글꼴을 HTML 파일 하나에 담아 더블클릭으로 실행
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  build: { outDir: 'pc', emptyOutDir: true, target: 'es2019', assetsInlineLimit: 100000000 },
});
