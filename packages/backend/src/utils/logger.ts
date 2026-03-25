export function getLogger(context: string) {
  const isProd = process.env['NODE_ENV'] === 'production';

  function format(level: string, message: string, meta?: Record<string, unknown>) {
    const timestamp = new Date().toISOString();
    if (isProd) {
      return JSON.stringify({ timestamp, level, context, message, ...meta });
    }
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
    return `${timestamp} [${level.toUpperCase()}] [${context}] ${message}${metaStr}`;
  }

  return {
    info(message: string, meta?: Record<string, unknown>) {
      // eslint-disable-next-line no-console
      console.log(format('info', message, meta));
    },
    warn(message: string, meta?: Record<string, unknown>) {
      // eslint-disable-next-line no-console
      console.warn(format('warn', message, meta));
    },
    error(message: string, meta?: Record<string, unknown>) {
      // eslint-disable-next-line no-console
      console.error(format('error', message, meta));
    },
    debug(message: string, meta?: Record<string, unknown>) {
      if (!isProd) {
        // eslint-disable-next-line no-console
        console.debug(format('debug', message, meta));
      }
    },
  };
}

export const logger = getLogger('app');
