import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { TypeOrmExceptionFilter } from './common/filters/typeorm-exception.filter';
import { type Configuration } from './config/configuration';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new TypeOrmExceptionFilter());

  const configService = app.get<ConfigService<Configuration>>(ConfigService);

  const config = new DocumentBuilder()
    .setTitle(configService.getOrThrow('api.title', { infer: true }))
    .setDescription(
      configService.getOrThrow('api.description', { infer: true }),
    )
    .setVersion(configService.getOrThrow('api.version', { infer: true }))
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  const port = configService.getOrThrow('port', { infer: true });
  await app.listen(port);
}
bootstrap();
