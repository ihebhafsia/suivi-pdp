import { Controller, Get, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { HealthReport } from '@pdp/shared-types';

import { HealthService } from './health.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(@Inject(HealthService) private readonly healthService: HealthService) {}

  @Get('live')
  @ApiOperation({ summary: 'Vérifie que le processus API est vivant' })
  @ApiResponse({ status: 200, description: 'Le processus répond.' })
  liveness(): HealthReport {
    return this.healthService.liveness();
  }

  @Get('ready')
  @ApiOperation({ summary: 'Vérifie PostgreSQL, Redis et le stockage privé' })
  @ApiResponse({ status: 200, description: 'Toutes les dépendances sont disponibles.' })
  @ApiResponse({ status: 503, description: 'Au moins une dépendance est indisponible.' })
  async readiness(): Promise<HealthReport> {
    const report = await this.healthService.readiness();
    if (report.status !== 'ok') {
      throw new HttpException(report, HttpStatus.SERVICE_UNAVAILABLE);
    }
    return report;
  }
}
