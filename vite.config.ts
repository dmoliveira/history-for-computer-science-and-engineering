import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    license: { fileName: 'licenses.txt' },
    rolldownOptions: {
      output: {
        // Let browsers cache the geometry library across changes to the aqueduct.
        codeSplitting: { groups: [{ name: 'three-core', test: /three\/build\/three\.core\.js$/ }] },
      },
    },
  },
})
