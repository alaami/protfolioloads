const { preBuildProduction } = require('./preBuildUtilities.js')

preBuildProduction().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
