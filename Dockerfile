# ---- Build aşaması ----
FROM node:22-alpine AS build
WORKDIR /app

# Bağımlılıkları kur (katman önbelleği için önce manifestler)
COPY package*.json ./
RUN npm ci

# Kaynakları kopyala ve statik siteyi üret
COPY . .
RUN npm run build

# ---- Servis aşaması ----
FROM nginx:1.27-alpine AS runtime

# Üretilen statik dosyalar
COPY --from=build /app/dist /usr/share/nginx/html
# Özel nginx yapılandırması (yönlendirme, gzip, önbellek)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# Basit sağlık kontrolü
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
