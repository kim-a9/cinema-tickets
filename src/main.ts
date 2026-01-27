import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

const port = process.env.PORT;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [
        'amqps://rxuaqmoi:p0tZgeywGHChMsKtZ_bn4j-kZve6aPx8@albatross.rmq.cloudamqp.com/rxuaqmoi',
      ],
      queue: 'reservation_expiration_queue',
      queueOptions: { durable: true },
    },
  });
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [
        'amqps://rxuaqmoi:p0tZgeywGHChMsKtZ_bn4j-kZve6aPx8@albatross.rmq.cloudamqp.com/rxuaqmoi',
      ],
      queue: 'payment_queue',
      queueOptions: {
        durable: true,
        arguments: {
          'x-dead-letter-exchange': '',
          'x-dead-letter-routing-key': 'reservation_expiration_queue',
        },
      },
    },
  });
  await app.startAllMicroservices();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(3000);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
