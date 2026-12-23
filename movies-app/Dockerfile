FROM node:24

WORKDIR /app

# Copy package files first and install, to use layer caching
COPY package*.json ./
RUN npm install

# Then copy the code
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
