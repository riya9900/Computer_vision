docker build -t orbitwatch-server .

docker run --rm -p 8000:8000 -e ORBITWATCH_CORS_ORIGINS='["http://localhost:3000"]' orbitwatch-server

