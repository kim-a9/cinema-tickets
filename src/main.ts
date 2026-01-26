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
