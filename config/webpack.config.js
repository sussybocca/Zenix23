const path = require('path');

module.exports = {
    entry: './src/packages/main.js',
    output: {
        path: path.resolve(__dirname, '../Zenix/dist/frontend'),
        filename: 'bundle.js'
    },
    module: {
        rules: [
            { test: /\.css$/, use: ['style-loader', 'css-loader'] },
            { test: /\.js$/, exclude: /node_modules/, use: 'babel-loader' }
        ]
    },
    mode: 'development' // can be overridden by zenix.config.js
};
