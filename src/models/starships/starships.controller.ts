import { Controller, Get, Param, Query, Version } from '@nestjs/common';

import {
  StarshipsQueryDto,
  StarshipsParamDto,
  StarshipsParamDtoV1,
} from './dto/starships.dto';
import { StarshipsService } from './starships.service';
import { StarshipsResponse } from './interfaces/starship.interface';

@Controller('starships')
export class StarshipsController {
  constructor(private starshipsService: StarshipsService) {}

  @Get()
  findAll(@Query() query: StarshipsQueryDto): Promise<StarshipsResponse> {
    const filters = {
      name: query.name,
      model: query.model,
      cost_in_credits: query.cost_in_credits,
    };

    return this.starshipsService.findAll(
      query.sort || '',
      query.order || 'asc',
      query.page,
      filters,
    );
  }

  /**
   * @deprecated Use findOneV1 instead.
   * Migration: Change parameter from 'model' to 'name'.
   */
  @Get(':model')
  findOne(@Param() params: StarshipsParamDto) {
    return this.starshipsService.findOne(params.model);
  }

  @Version('1')
  @Get(':name')
  findOneV1(@Param() params: StarshipsParamDtoV1) {
    return this.starshipsService.findOneV1(params.name);
  }
}
