import path from 'path'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'url'
import tailwindcss from '@tailwindcss/vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
    plugins: [tailwindcss()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    //Remove before production build, only for development - (Chnages not showing in the browser without this)
    server: {
        watch: {
            usePolling: true,  // Better file watching on Windows
        }
    }
})