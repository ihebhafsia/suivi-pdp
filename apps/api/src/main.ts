import 'reflect-metadata';

import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import helmet from 'helmet';
import pinoHttp from 'pino-http';

import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/global-exception.filter';
import { JsonLogger } from './common/json-logger';
import { loadApiConfiguration } from './configuration';

async function bootstrap(): Promise<void> {
  const configuration = loadApiConfiguration();
  const logger = new JsonLogger();
  const application = await NestFactory.create(AppModule, {
    bufferLogs: true,
    logger,
  });

  application.enableShutdownHooks();
  application.setGlobalPrefix('api');
  application.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });
  application.use(helmet());
  application.use(compression());
  application.use(
    pinoHttp({
      logger: logger.raw,
      redact: ['req.headers.authorization', 'req.headers.cookie', 'res.headers["set-cookie"]'],
      serializers: {
        req: (request) => ({
          id: request.id,
          method: request.method,
          url: request.url,
        }),
      },
    }),
  );
  application.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );
  application.useGlobalFilters(new GlobalExceptionFilter(logger));

  const swaggerConfiguration = new DocumentBuilder()
    .setTitle('API Suivi PDP — SAFT Bordeaux')
    .setDescription('API du suivi des plans de prévention')
    .setVersion(configuration.APP_VERSION)
    .addBearerAuth()
    .build();
  const swaggerDocument = SwaggerModule.createDocument(application, swaggerConfiguration);
  SwaggerModule.setup('api/docs', application, swaggerDocument);

  await application.listen(configuration.API_PORT, '0.0.0.0');
  logger.log(`API started on port ${configuration.API_PORT}`, 'Bootstrap');
}

void bootstrap();
