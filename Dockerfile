# Usamos la versión de Node que viste en los logs
FROM node:22.22.2-slim

# Directorio de trabajo
WORKDIR /app

# Copiamos solo los archivos de dependencias primero (optimiza caché)
COPY package*.json ./

# Instalamos solo lo necesario para producción
RUN npm ci --omit=dev

# Copiamos el resto del código
COPY . .

# El puerto que Railway te asigne
EXPOSE 5000

# Comando para arrancar
CMD ["node", "server.js"]