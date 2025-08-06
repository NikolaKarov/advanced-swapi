import { Controller, Get, Param, Query } from '@nestjs/common';

import { PlanetsService } from './planets.service';
import { PlanetsResponse } from './interfaces/planet.interface';
import { PlanetsQueryDto, PlanetsParamDto } from './dto/planets.dto';

@Controller('planets')
export class PlanetsController {
  constructor(private planetsService: PlanetsService) {}

  @Get()
  findAll(@Query() query: PlanetsQueryDto): Promise<PlanetsResponse> {
    const filters = {
      name: query.name,
      rotation_period: query.rotation_period,
      climate: query.climate,
    };

    return this.planetsService.findAll(
      query.sort || '',
      query.order || 'asc',
      query.page,
      filters,
    );
  }

  @Get(':name')
  findOne(@Param() params: PlanetsParamDto) {
    return this.planetsService.findOne(params.name);
  }
}
