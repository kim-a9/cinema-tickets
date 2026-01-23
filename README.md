# 🎬 Cinema Tickets API
Uma API robusta para gerenciamento de sessões de cinema e reservas de assentos, construída com tecnologias modernas e escaláveis.

🚀 Tecnologias Utilizadas
- Node.js + TypeScript - Ambiente de execução e linguagem tipada

- NestJS - Framework progressivo para construção eficiente de aplicações

- Express - Servidor web rápido e minimalista

- TypeORM - ORM para integração com banco de dados

- PostgreSQL - Banco de dados relacional robusto

- Docker - Containerização para ambiente consistente

- Docker Compose - Orquestração de múltiplos containers

## 📋 Pré-requisitos
Antes de começar, certifique-se de ter instalado em sua máquina:

- Node.js (v18 ou superior)

- Docker e Docker Compose

- PostgreSQL (opcional, se preferir não usar Docker)

- npm ou yarn

## 🏗️ Estrutura do Projeto

```console
cinema_tickets/
├── src/
│   ├── modules/
│   │   ├── session/
│   │   │   ├── entities/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   └── dtos/
│   │   ├── seat/
│   │   │   ├── entities/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   └── dtos/
│   │   ├── reservation/    # Próxima implementação
│   │   └── payment/       # Próxima implementação
│   ├── common/
│   ├── config/
│   └── app.module.ts
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md

```

## Configuração com Docker

1. Clone o repositório

```console
git clone <repositorio-do-projeto>
cd cinema_tickets
```

2. Configure as variáveis de ambiente
Crie um arquivo .env na raiz do projeto baseado no .env.example. 
EXEMPLO:
```console
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=user
DB_PASSWORD=password
DB_DATABASE=database

# Application
PORT=3000
NODE_ENV=development

# RabbitMQ (para implementações futuras)
RABBITMQ_URL=amqp://guest:guest@localhost:5672
```

3. Inicie os containers

```console
docker-compose up -d

```
Isso iniciará:

- PostgreSQL na porta 5432
- pgAdmin (opcional) na porta 5050
- RabbitMQ na porta 5672 (para implementações futuras)

4. Instale as dependências
```console
npm install
```

5. Execute as migrações do banco de dados
```console
npm run typeorm migration:run
```

6. Inicie a aplicação
Desenvolvimento:
```console
npm run start:dev
```


# 🔌 Endpoints Disponíveis
## Sessões (Session)

**POST /session**
Cria uma nova sessão.

Body:
```json
{
  "room": 1,
  "movie": "O Senhor dos Anéis: A Sociedade do Anel",
  "seat": "A1",
  "price": 15.00,
  "dateAndTime": "2023-10-10T15:00:00"
}
```

**GET /session**
Lista todas as sessões disponíveis.

Resposta exemplo:
```json
  {
    "id": "uuid",
    "room": 1,
    "movie": "O Senhor dos Anéis: A Sociedade do Anel",
    "seat": "A1",
    "price": 15.00,
    "dateAndTime": "2023-10-10T15:00:00"
  } 
  {"..."}
```

GET /sessions/:id
Retorna uma sessão específica.

PUT /sessions/:id
Atualiza uma sessão existente.

DELETE /sessions/:id
Remove uma sessão.


## Assentos (Seat)

**POST /seat**
Cria um novo assento.

Body:
```json
{
  "seatNumber": "A1",
  "status": "AVAILABLE",
  "session": "session_uuid"
}
```


**GET /seat**
Lista todos os assentos.

Resposta:
```json
  {
    "id": "uuid",
    "seatNumber": "A1",
    "status": "AVAILABLE",
    "session": {
      "id": "session_uuid",
      "movie": "O Senhor dos Anéis: A Sociedade do Anel"
    }
  }
```

GET /seats/:id
Retorna um assento específico.

GET /seats/session/:sessionId
Lista assentos por sessão.

PUT /seats/:id
Atualiza um assento existente.

DELETE /seats/:id
Remove um assento.

## 🔜 Próximas Implementações
1. Reservas (Reservation)
-Endpoints para criar, consultar e cancelar reservas
-Validação de assentos disponíveis
-Tempo limite para confirmação de reserva

2. Pagamentos (Payment)
-Integração com gateways de pagamento
-Processamento assíncrono de transações
-Notificações de status de pagamento

3. Mensageria com RabbitMQ
-Comunicação assíncrona entre serviços
-Notificações em tempo real
-Processamento em fila para pagamentos e reservas


# 📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.




Desenvolvido com ❤️ para cinéfilos e desenvolvedores