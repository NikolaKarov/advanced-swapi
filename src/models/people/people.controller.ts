import { Observable } from 'rxjs';
import { Controller, Get, Param, Query } from '@nestjs/common';

import { PeopleService } from './people.service';
import { PeopleQueryDto, PeopleParamDto } from './dto/people.dto';
import { Person, PeopleResponse } from './interfaces/person.interface';

@Controller('people')
export class PeopleController {
  constructor(private peopleService: PeopleService) {}

  @Get()
  findAll(@Query() query: PeopleQueryDto): Promise<PeopleResponse> {
    const filters = {
      name: query.name,
      gender: query.gender,
      birth_year: query.birth_year,
    };

    return this.peopleService.findAll(
      query.sort || '',
      query.order || 'asc',
      query.page,
      filters,
    );
  }

  @Get(':name')
  findOne(@Param() params: PeopleParamDto): Observable<Person | undefined> {
    return this.peopleService.findOne(params.name);
  }
}
