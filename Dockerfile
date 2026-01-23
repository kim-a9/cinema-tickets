# Estágio 1: Build
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copia arquivos de dependências
COPY package*.json ./

# Instala todas as dependências (incluindo devDependencies para o build)
RUN npm install

# Copia o restante do código
COPY . .

# Gera o build de produção (gera a pasta /dist)
RUN npm run build

# Estágio 2: Runner
FROM node:20-alpine

WORKDIR /usr/src/app

# Copia apenas o necessário do estágio de build
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/dist ./dist

# Instala apenas dependências de produção
RUN npm install --omit=dev

# Expõe a porta da API
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["node", "dist/main"]