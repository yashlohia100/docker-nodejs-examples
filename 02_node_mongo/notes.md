## NodeJS and MongoDB

### Running MongoDB container

```bash
docker run -d --name mongodb -p 27019:27017 mongo
```

### Using Dockerfile

#### Build image

```bash
docker build -t node-app-img .
```

#### Run image

```bash
docker run -p 8000:8000 --rm node-app-img
```

### Running NodeJS and MongoDB in container

In order to be able to communicate with each other both NodeJS and MongoDB container must be a part of same docker network.

#### Create docker network

```bash
docker network create node-mongo-network
```

#### Create MongoDB container

```bash
docker run -d --name mongodb --network node-mongo-network --rm mongo
```

#### Create NodeJS container

```bash
docker run --name node-app -p 8000:8000 --network node-mongo-network --rm node-app-img
```

### Using compose

#### Compose up

```bash
docker compose up -d --build
```
