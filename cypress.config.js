const { defineConfig } = require('cypress')
const cucumber = require('cypress-cucumber-preprocessor').default

module.exports = defineConfig({
  video: true,
  videosFolder: 'cypress/videos',
  videoCompression: 32,
  viewportWidth: 1920,
  viewportHeight: 1080,
  
  e2e: {
    specPattern: '**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      on('file:preprocessor', cucumber())
      return config
    }
  }
})

