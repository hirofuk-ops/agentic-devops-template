export function getConfig() {
  const env = process.env.FUNCTIONS_ENV || process.env.NODE_ENV || 'development';
  const cfg: any = {};
  cfg.NODE_ENV = env;
  cfg.DB_CONN = process.env.DB_CONN || (process.env.AZURE_SQL_CONN ? process.env.AZURE_SQL_CONN : undefined);
  return cfg;
}
