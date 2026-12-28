import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 유리 &는 스플래시가 그려진 뒤에 실행되므로, 그동안 파일만 미리 받아 둔다. 모바일은 쓰지 않는다
const preloadGlass = {
  name: 'preload-glass',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const chunk = Object.values(bundle ?? {}).find(({ name }) => name === 'GlassAmpersand')
      if (!chunk) return []
      const href = `/form_n_field/${chunk.fileName}`
      const attrs = { rel: 'modulepreload', crossorigin: true, href, media: '(min-width: 768px)' }
      return [{ tag: 'link', attrs, injectTo: 'head' }]
    },
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: '/form_n_field/', // GitHub Pages 주소의 하위 경로
  plugins: [react(), preloadGlass],
})
