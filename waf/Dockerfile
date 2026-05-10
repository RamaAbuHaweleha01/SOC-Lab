FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

# Install dependencies
RUN apt-get update && apt-get install -y \
    nginx \
    libnginx-mod-http-headers-more-filter \
    wget \
    gnupg2 \
    software-properties-common \
    && rm -rf /var/lib/apt/lists/*

# Install ModSecurity
RUN apt-get update && apt-get install -y \
    libmodsecurity3 \
    libmodsecurity3-dev \
    modsecurity-crs \
    nginx-modsecurity \
    && rm -rf /var/lib/apt/lists/*

# Download and install OWASP CRS
RUN mkdir -p /etc/nginx/modsecurity && \
    wget -O /tmp/crs.tar.gz https://github.com/coreruleset/coreruleset/archive/v3.3.4.tar.gz && \
    tar -xzf /tmp/crs.tar.gz -C /tmp && \
    cp -r /tmp/coreruleset-3.3.4/rules /etc/nginx/modsecurity/ && \
    cp /tmp/coreruleset-3.3.4/crs-setup.conf.example /etc/nginx/modsecurity/crs-setup.conf

# Configure ModSecurity
RUN mkdir -p /var/log/modsecurity && \
    chown -R www-data:www-data /var/log/modsecurity

COPY nginx.conf /etc/nginx/nginx.conf
COPY modsecurity.conf /etc/nginx/modsecurity/modsecurity.conf

# Default backend (can be overridden)
ENV BACKEND_HOST=vulnerable_website
ENV BACKEND_PORT=3000

COPY start.sh /start.sh
RUN chmod +x /start.sh

EXPOSE 80

CMD ["/start.sh"]
