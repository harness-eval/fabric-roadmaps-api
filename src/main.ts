import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { loadConfig } from './config/configuration';
import { assertStandInAllowed } from './config/stand-in.validator';

async function bootstrap() {
  const config = loadConfig();
  assertStandInAllowed(config);

  if (!config.sessionSecret && config.nodeEnv === 'production') {
    throw new Error('SESSION_SECRET is required in production');
  }

  const app = await NestFactory.create(AppModule);
  app.use(cookieParser(config.sessionSecret || undefined));
  app.enableCors({
    origin: config.webBaseUrl,
    credentials: true,
  });

  const swagger = new DocumentBuilder()
    .setTitle('Fabric Roadmaps API')
    .setDescription('Auth and session API for US-101')
    .setVersion('0.1.0')
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, swagger));

  await app.listen(config.port);
}

bootstrap();
