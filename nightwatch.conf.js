// Nightwatch configuration
// https://nightwatchjs.org/gettingstarted/configuration/
require('dotenv').config();

module.exports = {
  src_folders: ['tests'],
  page_objects_path: ['page_objects'],
  custom_commands_path: ['custom_commands'],
  custom_assertions_path: ['custom_assertions'],

  globals_path: 'globals.js',

  webdriver: {},

  test_settings: {
    default: {
      launch_url: process.env.LAUNCH_URL || 'https://practice.nightwatchjs.org',
      desiredCapabilities: {
        browserName: 'chrome',
      },
      webdriver: {
        start_process: true,
        server_path: '',
      },
    },

    chrome: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          w3c: true,
          args: ['--no-sandbox', '--headless=new'],
        },
      },
      webdriver: {
        start_process: true,
        server_path: '',
        cli_args: ['--port=9515'],
      },
    },

    'api.local': {
      launch_url: process.env.API_URL || 'https://reqres.in',
      desiredCapabilities: {},
      webdriver: {
        start_process: false,
      },
    },
  },
};
