import * as dotenv from 'dotenv'

dotenv.config()

const {
  // Appium server
  APPIUM_HOST = '127.0.0.1',
  APPIUM_PORT = '4723',

  // iOS capabilities
  IOS_DEVICE_NAME = 'iPhone Simulator',
  IOS_PLATFORM_VERSION = '16.4',
  IOS_UDID = '',

  // 'web' (Safari) | 'native' (app/bundleId)
  IOS_MODE = 'web',

  // Native app options (set trên macOS)
  IOS_APP = '',
  IOS_BUNDLE_ID = ''
} = process.env

const isNative = IOS_MODE === 'native'

export const config: WebdriverIO.Config = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',

  hostname: APPIUM_HOST,
  port: Number(APPIUM_PORT),
  path: '/',

  specs: ['./test/specs/**/*.ts'],
  exclude: [],

  maxInstances: 1,

  logLevel: 'info',
  bail: 0,

  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': IOS_DEVICE_NAME,
      'appium:platformVersion': IOS_PLATFORM_VERSION,

      ...(IOS_UDID ? { 'appium:udid': IOS_UDID } : {}),

      ...(isNative
        ? {
            ...(IOS_APP ? { 'appium:app': IOS_APP } : {}),
            ...(IOS_BUNDLE_ID ? { 'appium:bundleId': IOS_BUNDLE_ID } : {}),
            'appium:noReset': true,
            'appium:newCommandTimeout': 300
          }
        : {
            browserName: 'Safari'
          })
    }
  ],

  services: [
    [
      'appium',
      {
        args: {
          address: APPIUM_HOST,
          port: Number(APPIUM_PORT)
        }
      }
    ]
  ],

  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 600000
  }
}