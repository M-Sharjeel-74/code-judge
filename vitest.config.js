import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    include: ['{apps,packages}/*/test/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      // Backend only: the project's 70% target is for backend code.
      include: ['apps/{api,worker,runner}/src/**/*.js', 'packages/shared/src/**/*.js'],
      // A subfolder, because the container user may not delete /app/coverage itself.
      reportsDirectory: 'coverage/report',
      reporter: ['text', 'lcov'],
      thresholds: { lines: 70 },
    },
  },
});
