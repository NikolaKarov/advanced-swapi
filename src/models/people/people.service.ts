import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { map, Observable, switchMap, forkJoin, of, firstValueFrom } from 'rxjs';

import { applyFilters, applySorting, FilterParams } from 'src/utils';
import { Starship } from '../starships/interfaces/starship.interface';
import { Person, PeopleResponse } from './interfaces/person.interface';

@Injectable()
export class PeopleService {
  constructor(private readonly httpService: HttpService) {}

  private fetchStarshipsForPerson(person: Person): Observable<Person> {
    if (person.starships.length === 0) {
      return of({ ...person, starships: [] });
    }

    const starshipRequests = person.starships.map((starshipUrl: string) =>
      this.httpService
        .get<Starship>(starshipUrl)
        .pipe(map((response) => response.data.name)),
    );

    return forkJoin(starshipRequests).pipe(
      map((starships) => ({
        ...person,
        starships: starships,
      })),
    );
  }

  async findAll(
    sort: string,
    order: 'asc' | 'desc',
    page: string | undefined,
    filters: FilterParams,
  ): Promise<PeopleResponse> {
    let response = await firstValueFrom(
      this.httpService
        .get<PeopleResponse>(
          `${process.env.SWAPI_URL}/people${page ? `?page=${page}` : ''}`,
        )
        .pipe(map((response) => response.data)),
    );

    // Apply filters
    response = {
      ...response,
      results: applyFilters(response.results, filters),
    };

    // Apply sorting
    response = {
      ...response,
      results: applySorting(response.results, sort, order),
    };

    return response;
  }

  findOne(name: string): Observable<Person | undefined> {
    return this.httpService
      .get<PeopleResponse>(`${process.env.SWAPI_URL}/people`)
      .pipe(
        map((response) => response.data.results),
        map((people) =>
          people.find((person) =>
            person.name.toLowerCase().includes(name.toLowerCase()),
          ),
        ),
        switchMap((person) => {
          if (!person) {
            return of(undefined);
          }
          return this.fetchStarshipsForPerson(person);
        }),
      );
  }
}
