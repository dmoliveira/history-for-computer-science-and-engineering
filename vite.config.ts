import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    license: { fileName: 'licenses.txt' },
    rolldownOptions: {
      output: {
        // Keep large, independently updated assets cacheable across interface edits.
        codeSplitting: {
          groups: [
            { name: 'course-text', test: /\/src\/content\/era[1-8]\.ts$/ },
            { name: 'three-core', test: /three\/build\/three\.core\.js$/ },
          ],
        },
      },
    },
  },
})
