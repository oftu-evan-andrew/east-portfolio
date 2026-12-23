import { defineConfig } from 'vite'

// Plain HTML pages, one folder each, so every address ends in a readable name.
export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: ['index.html', 'binderly/index.html', 'barbershop/index.html', 'gulaman/index.html'],
    },
  },
})
