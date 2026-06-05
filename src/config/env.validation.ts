import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  // APP ENVIRONMENT
  NODE_ENV: Joi.string()
    .required()
    .valid('development', 'production', 'test', 'provision'),
  PORT: Joi.number().required().port(),
  API_URL: Joi.string().uri().required(),
  FRONTEND_URL: Joi.string().uri().required(),

  // METADATA
  API_TITLE: Joi.string().required(),
  API_DESCRIPTION: Joi.string().required(),
  API_VERSION: Joi.string().required(),

  // DATABASE
  DB_HOST: Joi.string().hostname().required(),
  DB_PORT: Joi.number().required().port(),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),

  // JWT
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().required(),

  // MAIL
  MAIL_HOST: Joi.string().required(),
  MAIL_PORT: Joi.number().required().port(),
  MAIL_USER: Joi.string().required(),
  MAIL_PASS: Joi.string().required(),
  MAIL_FROM: Joi.string().required(),
  MAIL_SECURE: Joi.bool().required(),
});
