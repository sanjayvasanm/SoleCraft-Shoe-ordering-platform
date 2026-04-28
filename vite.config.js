import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        catalog: resolve(__dirname, 'catalog.html'),
        pdp: resolve(__dirname, 'pdp.html'),
        cart: resolve(__dirname, 'cart.html'),
        checkout: resolve(__dirname, 'checkout.html'),
        accessories: resolve(__dirname, 'accessories.html'),
        care: resolve(__dirname, 'care.html')
      },
    },
  },
})
