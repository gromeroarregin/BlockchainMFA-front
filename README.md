# BlockchainMFAFront

Aplicación principal para el proyecto MFA por blockchain

## Installation

Utilizar NPM, PNPM, Yarn u otro gestor para instalar desde el directorio raiz

```bash
PNPM install
```

Crear las variables de entorno para Angular

```bash
ng generate environments
```


Definir las siguientes variables de entorno de angular

```bash
key_URL: 'https://one-keycloak-main.onrender.com',
key_realm: 'Guille',
key_clientId: 'BlockchainMFA-front',

express_SERVER: "http://localhost:3000",
express_LOGIN_ENDPOINT: "/login",
express_KEY_ENDPOINT: "/key",

verif_URL: 'http://localhost:4201/',
```


## Usage

utilizar NPM o Angular para desplegar el proyecto

```bash
npm start
ng serve
```

Utilizar un browser para acceder a la página de despliegue, por defecto http://localhost:4200


## Contributing


## License