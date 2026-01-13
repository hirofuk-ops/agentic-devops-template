// Local shim for @github/spark/spark
// Re-export public surface from local-spark index for compatibility
export * from './index'

// Side-effect: log for debugging in dev
if (typeof window !== 'undefined') {
  // eslint-disable-next-line no-console
  console.log('local @github/spark shim loaded')
}
