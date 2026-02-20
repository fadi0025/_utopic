import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: '.', // نقطة البداية هي المجلد الرئيسي (اللي فيه index.html)
  build: {
    outDir: 'dist', // الملفات النهائية تطلع في مجلد dist
    emptyOutDir: true // يمسح أي ملفات قديمة قبل البناء الجديد
  },
  server: {
    fs: {
      strict: true,
      deny: ['..'] // حماية من الوصول لمجلدات خارج المشروع
    }
  }
})
