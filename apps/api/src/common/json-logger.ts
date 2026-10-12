import type { LoggerService } from '@nestjs/common';
import pino, { type Logger } from 'pino';

export class JsonLogger implements LoggerService {
  readonly raw: Logger;

  constructor() {
    this.raw = pino({
      level: process.env.LOG_LEVEL ?? 'info',
      base: {
        service: 'pdp-api',
      },
      redact: {
        paths: [
          '*.password',
          '*.token',
          '*.secret',
          '*.authorization',
          '*.cookie',
          'req.headers.authorization',
          'req.headers.cookie',
        ],
        censor: '[REDACTED]',
      },
    });
  }

  log(message: unknown, context?: string): void {
    this.raw.info({ context }, this.toMessage(message));
  }

  error(message: unknown, trace?: string, context?: string): void {
    this.raw.error({ context, trace }, this.toMessage(message));
  }

  warn(message: unknown, context?: string): void {
    this.raw.warn({ context }, this.toMessage(message));
  }

  debug(message: unknown, context?: string): void {
    this.raw.debug({ context }, this.toMessage(message));
  }

  verbose(message: unknown, context?: string): void {
    this.raw.trace({ context }, this.toMessage(message));
  }

  fatal(message: unknown, context?: string): void {
    this.raw.fatal({ context }, this.toMessage(message));
  }

  private toMessage(message: unknown): string {
    return typeof message === 'string' ? message : 'Structured application event';
  }
}
