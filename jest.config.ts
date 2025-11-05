import nextJest from 'next/jest.js'
import type { Config } from '@jest/types'

const createJestConfig = nextJest({
  dir: './', // Path ke root Next.js kamu
})

const config: Config.InitialOptions = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(next|react|react-dom|@testing-library)/)',
  ],
}

export default createJestConfig(config)