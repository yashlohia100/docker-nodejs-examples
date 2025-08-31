## NodeJS App

### Using Dockerfile

#### Build image

```bash
docker build -t node-app-img .
```

#### Run image

```bash
docker run -p 8000:8000 node-app-img
```

### Using docker compose

#### Compose up

```bash
docker compose up --build
```

```bash
docker compose down
```
