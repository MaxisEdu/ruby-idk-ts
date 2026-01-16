export const env = {
  port: Number(process.env.PORT ?? 3040),
  nodeEnv: process.env.NODE_ENV ?? "development",
};
