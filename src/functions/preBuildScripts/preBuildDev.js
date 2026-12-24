const { preBuildDevelopment } = require('./preBuildUtilities.js')

preBuildDevelopment().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
