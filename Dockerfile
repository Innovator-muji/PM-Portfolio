FROM node:20-alpine

WORKDIR /usr/src/app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install --production

# Copy the server code
COPY server.js ./

# Expose the backend port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
