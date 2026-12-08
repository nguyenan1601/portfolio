FROM nginx:alpine
COPY index.html styles.css main.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
