const { override, fixBabelImports } = require('customize-cra')

module.exports = {
  webpack: override(
    fixBabelImports('import', {
      libraryName: 'antd-mobile',
      style: 'css'
    })
  ),
  // CRA 5 registers its development middleware through the old webpack-dev-server hooks.
  devServer: configFactory => (...args) => {
    const { onBeforeSetupMiddleware, onAfterSetupMiddleware, https, ...config } = configFactory(...args)
    if (https) config.server = { type: 'https', options: https === true ? {} : https }
    config.setupMiddlewares = (middlewares, server) => {
      onBeforeSetupMiddleware(server)
      onAfterSetupMiddleware(server)
      return middlewares
    }
    return config
  }
}
