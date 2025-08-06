import { Controller, Get, Param, Query } from '@nestjs/common';

import { Role } from 'src/enums/role.enum';
import { FilmsService } from './films.service';
import { Roles } from 'src/decorators/roles.decorator';
import { FilmsResponse } from './interfaces/film.interface';
import { FilmsQueryDto, FilmsParamDto } from './dto/films.dto';

@Controller('films')
export class FilmsController {
  constructor(private filmsService: FilmsService) {}

  @Get()
  findAll(@Query() query: FilmsQueryDto): Promise<FilmsResponse> {
    const filters = {
      title: query.title,
      director: query.director,
      release_date: query.release_date,
    };

    return this.filmsService.findAll(
      query.sort || '',
      query.order || 'asc',
      query.page,
      filters,
    );
  }

  @Get(':title')
  @Roles(Role.Admin)
  findOne(@Param() params: FilmsParamDto) {
    return this.filmsService.findOne(params.title);
  }
}
