# CRUD Serverless Users

API REST serverless para gestionar usuarios, construida con **Serverless Framework**, **AWS Lambda** y **DynamoDB**.

## Arquitectura

El proyecto implementa un CRUD completo de usuarios con 4 funciones Lambda:

| Funcion | Metodo | Endpoint | Runtime | Descripcion |
|---------|--------|----------|---------|-------------|
| getUsers | GET | `/users/{id}` | Node.js 20.x | Obtener usuario por ID |
| createUsers | POST | `/users` | Node.js 20.x | Crear un nuevo usuario |
| updateUsers | PATCH | `/users/{id}` | Node.js 20.x | Actualizar el nombre de un usuario |
| deleteUsers | DELETE | `/users/{id}` | Python 3.8 | Eliminar un usuario por ID |

**Infraestructura desplegada:**
- AWS Lambda (funciones)
- API Gateway (endpoints HTTP)
- DynamoDB (tabla `usersTable` con partition key `id`)

## Requisitos previos

- [Node.js](https://nodejs.org/) (v20.x recomendado)
- [Python 3.8+](https://www.python.org/) (para la funcion `deleteUsers`)
- [Java Runtime Engine (JRE)](https://www.java.com/) (necesario para DynamoDB Local)
- Cuenta de AWS con credenciales configuradas
- Cuenta en [Serverless Dashboard](https://app.serverless.com/) (para el deploy con CI/CD)

## Instalacion local

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd serverless-curso
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Instalar Serverless Framework de forma global (opcional)

```bash
npm install -g serverless
```

Si no lo instalas de forma global, puedes usar `npx sls` en lugar de `sls` en todos los comandos.

### 4. Instalar DynamoDB Local

```bash
npx sls dynamodb install
```

Esto descarga una version local de DynamoDB que corre en tu maquina para desarrollo.

## Ejecucion local

### Iniciar DynamoDB Local y Serverless Offline

```bash
npx sls offline start
```

Esto levanta:
- **DynamoDB Local** en `http://localhost:8000` (base de datos en memoria)
- **API Gateway Local** en `http://localhost:3000`

La tabla `usersTable` se crea automaticamente gracias a la configuracion `migrate: true`.

### Probar los endpoints localmente

**Crear un usuario:**
```bash
curl -X POST http://localhost:3000/dev/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan", "email": "juan@example.com"}'
```

**Obtener un usuario:**
```bash
curl http://localhost:3000/dev/users/{id}
```

**Actualizar un usuario:**
```bash
curl -X PATCH http://localhost:3000/dev/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan Actualizado"}'
```

**Eliminar un usuario:**
```bash
curl -X DELETE http://localhost:3000/dev/users/{id}
```

> Reemplaza `{id}` por el UUID que devuelve el endpoint de creacion.

## Deploy manual a AWS

### 1. Configurar credenciales de AWS

```bash
aws configure
```

O exporta las variables de entorno:

```bash
export AWS_ACCESS_KEY_ID=tu_access_key
export AWS_SECRET_ACCESS_KEY=tu_secret_key
```

### 2. Desplegar

```bash
npx sls deploy
```

Esto despliega toda la infraestructura (Lambda, API Gateway, DynamoDB) en la region `us-east-1`. Al finalizar, la consola mostrara las URLs de los endpoints desplegados.

### 3. Eliminar el stack

```bash
npx sls remove
```

## CI/CD con GitHub Actions

El proyecto incluye un pipeline de CI/CD que se ejecuta automaticamente cuando se crea un **Pull Request hacia `main`**.

### Flujo del pipeline

1. **Build/Test** - Instala dependencias y ejecuta los tests
2. **Deploy** - Si los tests pasan, despliega a AWS usando Serverless Framework y deja un comentario en el PR confirmando el deploy

### Configurar los secrets en GitHub

Ve a tu repositorio en GitHub > **Settings** > **Secrets and variables** > **Actions** y agrega los siguientes secrets:

| Secret | Descripcion |
|--------|-------------|
| `AWS_ACCESS_KEY_ID` | Access Key de tu usuario IAM con permisos para Lambda, API Gateway, DynamoDB, CloudFormation, S3 e IAM |
| `AWS_SECRET_ACCESS_KEY` | Secret Key del mismo usuario IAM |
| `SERVERLESS_ACCESS_KEY` | Access Key de [Serverless Dashboard](https://app.serverless.com/) (Settings > Access Keys) |

### Permisos IAM necesarios

El usuario IAM que uses para el deploy necesita permisos sobre los siguientes servicios:
- **Lambda** - Crear y actualizar funciones
- **API Gateway** - Crear y configurar endpoints
- **DynamoDB** - Crear tablas
- **CloudFormation** - Gestionar el stack
- **S3** - Almacenar artefactos de deploy
- **IAM** - Crear roles para las funciones Lambda
- **CloudWatch Logs** - Logs de las funciones

### Como desplegar

1. Crea una nueva rama desde `main`:
   ```bash
   git checkout -b mi-feature
   ```

2. Realiza tus cambios y haz commit:
   ```bash
   git add .
   git commit -m "feat: mi nuevo cambio"
   ```

3. Sube la rama y crea un Pull Request:
   ```bash
   git push origin mi-feature
   ```

4. Abre un PR hacia `main` en GitHub. El pipeline se ejecutara automaticamente.

5. Una vez que el deploy sea exitoso, veras un comentario en el PR: **"Your SLS App was deployed!"**

## Estructura del proyecto

```
serverless-curso/
├── .github/
│   └── workflows/
│       └── workflow.yaml      # Pipeline de CI/CD
├── createUsers/
│   └── handler.js             # Lambda para crear usuarios (Node.js)
├── getusers/
│   └── handler.js             # Lambda para obtener usuarios (Node.js)
├── updateUsers/
│   └── handler.js             # Lambda para actualizar usuarios (Node.js)
├── deleteUsers/
│   └── handler.py             # Lambda para eliminar usuarios (Python)
├── serverless.yml             # Configuracion de Serverless Framework
├── package.json               # Dependencias de Node.js
└── README.md
```

## Dependencias

| Paquete | Uso |
|---------|-----|
| `aws-sdk` | SDK de AWS para interactuar con DynamoDB desde Node.js |
| `serverless-offline` | Emular API Gateway y Lambda localmente |
| `serverless-dynamodb` | Emular DynamoDB localmente para desarrollo |
