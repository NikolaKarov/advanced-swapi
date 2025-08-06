import {
  Inject,
  Injectable,
  CallHandler,
  NestInterceptor,
  ExecutionContext,
} from '@nestjs/common';
import { Logger } from 'winston';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { tap, catchError } from 'rxjs/operators';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();

    const { method, url } = request;

    // Log incoming request
    this.logger.info(`Request: ${method} ${url}`);

    return next.handle().pipe(
      tap(() => {
        // Log successful response
        this.logger.info(`Response: ${method} ${url}`);
      }),
      catchError((error: any) => {
        // Log error response
        const errorMessage =
          error instanceof Error ? error.message : 'Unknown error';
        this.logger.error(
          `Response: ${method} ${url} - Error: ${errorMessage}`,
        );

        throw error;
      }),
    );
  }
}
