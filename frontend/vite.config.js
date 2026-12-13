import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],server:{proxy:{'/api':'https://www.given-kessia-usman62627-1f763a8b.cloud.mistral.run'}}});
