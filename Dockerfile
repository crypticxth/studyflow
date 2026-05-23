# Use official lightweight Nginx image
FROM nginx:alpine

# Copy static assets to Nginx public folder
COPY . /usr/share/nginx/html

# Expose port 80 for traffic
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
