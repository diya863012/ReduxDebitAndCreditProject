# 1. Use the official Node image as a base
FROM node:18-alpine

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy package.json and package-lock.json
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy the rest of the app
COPY . .

# 6. Build the React app for production
RUN npm run build

# 7. Use nginx to serve the build
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html

# 8. Expose port 80 and start nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
