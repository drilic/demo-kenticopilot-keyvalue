const baseWebpackConfig = require('@kentico/xperience-webpack-config');

module.exports = (webpackConfigEnv, argv) => {
    const base = baseWebpackConfig({
        orgName: 'dancinggoat',
        projectName: 'admin',
        webpackConfigEnv: webpackConfigEnv,
        argv: argv
    });

    return {
        ...base,
        module: {
            rules: [
                {
                    test: /\.(ts|tsx)$/,
                    exclude: /node_modules/,
                    use: 'babel-loader'
                }
            ]
        }
    };
};
