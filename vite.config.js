import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],

    build: {
        rolldownOptions: {
            input: {
                main: resolve('index.html'),
                dashboard: resolve('dashboard.html'),
            },
        },
    },
})