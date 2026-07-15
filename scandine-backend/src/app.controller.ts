import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  // GET /api/v1/health
  @Get('health')
  health() {
    return { status: 'ok', service: 'scandine-api', timestamp: new Date().toISOString() };
  }
}
