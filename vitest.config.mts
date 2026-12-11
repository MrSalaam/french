import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    fileParallelism: false,
    // Integration tests run against a dedicated database, never the dev one.
    env: { DATABASE_URL: 'postgresql://french:french_dev_password@localhost:5434/french_school_test' },
  },
})
