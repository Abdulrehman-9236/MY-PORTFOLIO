# Lightweight static-site image for Abdul Rehman's portfolio
FROM nginx:alpine
COPY index.html style.css script.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
EXPOSE 80
