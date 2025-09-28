# BlockchainMFAFront

Aplicación principal para el proyecto MFA por blockchain

## Installation

Utilizar NPM, PNPM, Yarn u otro gestor para instalar desde el directorio raiz (El proyecto está hecho en NPM, otros necesitan import)

```bash
npm install
```

Crear las variables de entorno para Angular

```bash
ng generate environments
```


Definir las siguientes variables de entorno de angular

```bash
key_URL: '',
key_realm: '',
key_clientId: '',

express_SERVER: "",
express_LOGIN_ENDPOINT: "",
express_KEY_ENDPOINT: "",

verif_URL: '',
```


## Usage

utilizar NPM o Angular para desplegar el proyecto

```bash
npm start
ng serve
```

Utilizar un browser para acceder a la página de despliegue, por defecto http://localhost:4200


## Dependencies

* Node.js: 22.18.0 
* Angular: 19.2.0
* Keycloak-Angular: 19.0.0
* Keycloak-js: 26.2.0


## Contributing


## License