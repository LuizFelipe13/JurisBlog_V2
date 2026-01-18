const { createProxyMiddleware } = require('http-proxy-middleware');
const { env } = require('process');

// AQUI MUDOU: Apenas o endereço HTTP puro, igual ao Swagger
const target = 'http://localhost:5257';

const context = [
    "/weatherforecast",
    "/Auth",
    "/api"
];

const onError = (err, req, resp, target) => {
    console.error(`${err.message}`);
}

module.exports = function (app) {
    const appProxy = createProxyMiddleware(context, {
        target: target,
        onError: onError,
        secure: false,
        headers: {
            Connection: 'Keep-Alive'
        }
    });

    app.use(appProxy);
};