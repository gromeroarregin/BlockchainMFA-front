export const environment = {
    production: false,

    //Keycloak Environment
    key_URL: 'https://one-keycloak-main.onrender.com',
    key_realm: 'Guille',
    key_clientId: 'BlockchainMFA-front',

    //Express Environment
    express_SERVER: "http://localhost:3000",
    express_LOGIN_ENDPOINT: "/login",
    express_KEY_ENDPOINT: "/key",

    //Verification App
    verif_URL: 'http://localhost:4201/',
};

