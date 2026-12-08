# Fontes para Instagram: offline web tool (fancy Unicode fonts + name/bio limit checker) on nginx.
# Build: python3 tools/build.py && docker build -t iamnazzal/fontes-para-instagram:1.0.0 .
FROM nginxinc/nginx-unprivileged:1.27-alpine
LABEL org.opencontainers.image.title="fontes-para-instagram" \
      org.opencontainers.image.description="Offline web tool: 20 Unicode font styles for profile name and bio, 30/150 character limit checker with live preview, and styled-to-plain text converter." \
      org.opencontainers.image.url="https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/" \
      org.opencontainers.image.source="https://github.com/nbkdevs/fontes-para-instagram" \
      org.opencontainers.image.documentation="https://github.com/nbkdevs/fontes-para-instagram#readme" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="1.0.0" \
      org.opencontainers.image.vendor="Fonte de Letra" \
      org.opencontainers.image.authors="Fonte de Letra <nbkdevs@gmail.com>"
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY web/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
