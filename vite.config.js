import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// In dev, /api requests are forwarded to PHP running under XAMPP.
export default defineConfig({ plugins: [react()], server: { proxy: { '/api': { target: 'http://localhost/fitpulse', changeOrigin: true } } } });
