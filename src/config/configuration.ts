export const configuration = () => ({
  nodeEnv: process.env.NODE_ENV,
  port: Number(process.env.PORT),
  database: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
  mail: {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
    from: process.env.MAIL_FROM,
    secure: process.env.MAIL_SECURE === 'true',
  },
  api: {
    url: process.env.API_URL,
    title: process.env.API_TITLE,
    description: process.env.API_DESCRIPTION,
    version: process.env.API_VERSION,
  },
  frotend: {
    url: process.env.FRONTEND_URL,
  },
});

export type Configuration = ReturnType<typeof configuration>;
