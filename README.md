# 🎬 Cinema Tickets API
## Visão Geral

Este projeto é uma solução de back-end desenvolvida em NestJS para um sistema de venda de ingressos de cinema, focado em resolver o desafio crítico de concorrência em ambientes distribuídos. O sistema garante que um assento não seja vendido duas vezes, implementando um fluxo de reserva temporária com expiração e processamento assíncrono via mensageria.

A arquitetura é composta por uma API RESTful e serviços de microsserviços para lidar com a lógica de negócios, persistência de dados e comunicação assíncrona.

## 🚀 Tecnologias Escolhidas

| Tecnologia | Propósito | Justificativa |
| :--- | :--- | :--- |
| **NestJS** | Framework Node.js | Requisito obrigatório. Escolhido por sua arquitetura modular, escalável e baseada em TypeScript, ideal para construir aplicações de back-end robustas e de fácil manutenção. |
| **PostgreSQL** | Banco de Dados Relacional | Utilizado para garantir a integridade transacional e a persistência dos dados críticos (Sessões, Assentos, Vendas).|
| **RabbitMQ** | Sistema de Mensageria | Essencial para o processamento assíncrono de eventos (criação, expiração e confirmação de reservas). Permite a implementação de filas com TTL (Time-To-Live) para gerenciar a expiração automática de reservas temporárias. |
| **TypeORM** | ORM | Facilita a interação com o PostgreSQL, seguindo o padrão de design do NestJS. |

## Estratégias Implementadas para Concorrência

O controle de concorrência é a peça central deste projeto. A solução adota uma abordagem que combina transações de banco de dados e mensageria assíncrona para garantir a atomicidade das operações e a coordenação entre múltiplas instâncias da aplicação.

- **Reserva Otimista com Transação:** Ao criar uma reserva, o sistema utiliza uma transação de banco de dados para verificar o status do assento e alterá-lo para `RESERVED` em uma única operação atômica. Isso previne que duas requisições simultâneas consigam reservar o mesmo assento.
- **Reservas com TTL:** A reserva é criada com um tempo de expiração de 30 segundos. Um evento é publicado em uma fila do RabbitMQ configurada com TTL (Time-To-Live)*.
- **Expiração Automática (DLQ):** Se o pagamento não for confirmado dentro de 30 segundos, a mensagem expira na fila TTL e é automaticamente roteada para uma Dead Letter Queue (DLQ). Um consumidor monitora a DLQ e, ao receber a mensagem de expiração, libera o assento no banco de dados, alterando seu status de volta para `AVAILABLE`.


## 📋 Pré-requisitos
Antes de começar, certifique-se de ter instalado em sua máquina:

*   [Docker](https://www.docker.com/)
*   [Docker Compose](https://docs.docker.com/compose/)
*   [Node.js](https://nodejs.org/) e `npm`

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
│   │   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   └── dtos/
│   │   ├── reservation/
│   │   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   └── dtos/    
│   │   └── payment/ 
│   │       ├── entities/
│   │       ├── controllers/
│   │       ├── services/
│   │       └── dtos/      
│   │
│   ├── main.ts
│   └── app.module.ts
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md

```

## Configuração com Docker

### 1. Execução com Docker Compose (Recomendado)

Esta é a forma mais simples de subir toda a infraestrutura (API, PostgreSQL, RabbitMQ, Redis).

1.  Clone o repositório:
```bash
  git clone https://github.com/kim-a9/cinema-tickets.git
  cd cinema-tickets
```

2. Crie o arquivo de variáveis de ambiente (`.env`) na raiz do projeto, usando o `.env.example`:
```console
  # Variáveis de Ambiente
  NODE_ENV=development
  PORT=3000

  # Configuração do Banco de Dados (PostgreSQL)
  DB_HOST=postgres
  DB_PORT=5432
  DB_USERNAME=postgres
  DB_PASSWORD=1234
  DB_DATABASE=postgres

  # Configuração do Redis
  REDIS_HOST=redis
  REDIS_PORT=6379

  # Configuração do RabbitMQ (Para uso com Docker)
  RMQ_URL=amqp://guest:guest@rabbitmq:5672
```

3. Suba o ambiente:
```bash
  docker-compose up --build -d
```

A aplicação estará acessível em `http://localhost:3000`.

### 2. Execução Local com CloudAMQP (Alternativa)

Caso não seja possível rodar o Docker Compose, você pode executar a aplicação localmente, utilizando um serviço de mensageria externo como o CloudAMQP.

1.  Instale as dependências:
```bash
  npm install
```

2.  Configure o `.env`:
Mantenha as configurações do PostgreSQL apontando para uma instância local ou remota. Substitua a variável `RMQ_URL` pela URL de conexão do seu CloudAMQP (ou utilize a URL hardcoded no código, se for o caso). Exemplo:
```bash
  RMQ_URL=amqps://[username]:[password]@[host]/[vhost]
```
    

3.  Inicie a aplicação:
```bash
  npm start:dev
```



# 🔌 Endpoints Disponíveis

| Módulo | Método | Endpoint | Descrição |
| :--- | :--- | :--- | :--- |
| Sessão | `POST` | `/session` | Cria uma nova sessão de cinema e gera automaticamente os assentos disponíveis. |
| Sessão | `GET` | `/seat` | Busca por todos os assentos disponíveis. |
| Sessão | `GET` | `/seat/:id` | Busca detalhes de um assento |
| Reserva | `POST` | `/reservation` | Cria uma reserva temporária para um ou mais assentos. |
| Pagamento | `POST` | `/payment` | Confirma o pagamento de uma reserva, convertendo-a em venda definitiva. |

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
**Resposta**
![session 200](docs/post%20session%20200.png)


**GET /seat** - Lista todos os assentos.

**Resposta**
![seat 200](docs/get%20all%20seat%20200.png) 

**POST /reservation** - Cria uma reserva temporária para o assento escolhido.

```json
{
  "session": "c1a2b3c4-d5e6-7f8g-9h0i-j1k2l3m4n5o6",
  "seat": ["a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6"], 
  "status": "PENDING"
}
```
***Resposta (Exemplo):**
![reservation 200](docs/reservation%20queue%20200%20ok.png) 

**POST /payment** - Confirma o pagamento da reserva, convertendo-a em uma venda definitiva.

```json
  {
    "reservationId": "r1e2s3e4-r5v6-7a8t-9i0o-n1i2d3e4n5t6",
    "paymentMethod": "Credit Card"
  }
```
* **Resposta (Exemplo):**
![payment 200](docs/payment%20sucessful%20200%20.png) 



### Teste de Expiração (Opcional)

Para testar a expiração, repita os Passos 1, 2 e 3. Não execute o teste de pagamento. Aguarde 5 minutos. O sistema de mensageria deve processar a expiração, e o assento deve retornar ao status `AVAILABLE`.

## Decisões Técnicas e Implementação

### Mensageria com TTL e DLQ

- O módulo de reserva (`reservation.module.ts`) utiliza o RabbitMQ para gerenciar a expiração de reservas.
- Fila Principal (`reservation_ttl_queue`): Configurada com `x-message-ttl: 300000` (5 minutos, para poder testar com tranquilidade).
- Dead Letter Exchange/Queue: A fila principal redireciona mensagens expiradas para a fila `reservation_expiration_queue`.
- Consumidor: Um consumidor de eventos monitora a fila de expiração para liberar o assento no banco de dados, garantindo que a lógica de liberação não bloqueie o fluxo principal da API.

### Limitações Conhecidas

- A URL de conexão do RabbitMQ no `reservation.module.ts` está hardcoded para um serviço CloudAMQP de exemplo. Em um ambiente de produção, esta URL deve ser injetada via `ConfigService` para garantir a segurança e flexibilidade.
- Idempotência: A proteção contra reenvio de requisições (Idempotência) não foi totalmente implementada para todos os endpoints, sendo um ponto de melhoria.

# Melhorias Futuras

- Implementar testes.
- Adicionar um *rate limiter* (utilizando Redis) para proteger a API contra abusos e ataques de negação de serviço.
- Integrar Swagger/OpenAPI para gerar documentação interativa em `/api-docs`.


# 📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.


#

Desenvolvido com ❤️ para cinéfilos e desenvolvedores