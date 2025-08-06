import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { map, Observable, switchMap, forkJoin, of, firstValueFrom } from 'rxjs';

import { Person } from '../people/interfaces/person.interface';
import { applyFilters, applySorting, FilterParams } from 'src/utils';
import { Planet, PlanetsResponse } from './interfaces/planet.interface';

@Injectable()
export class PlanetsService {
  constructor(private readonly httpService: HttpService) {}

  private fetchResidentsForPlanet(planet: Planet): Observable<Planet> {
    if (planet.residents.length === 0) {
      return of({ ...planet, residents: [] });
    }

    const residentRequests = planet.residents.map((residentUrl: string) =>
      this.httpService
        .get<Person>(residentUrl)
        .pipe(map((response) => response.data.name)),
    );

    return forkJoin(residentRequests).pipe(
      map((residents) => ({
        ...planet,
        residents: residents,
      })),
    );
  }

  async findAll(
    sort: string,
    order: 'asc' | 'desc',
    page: string | undefined,
    filters: FilterParams,
  ): Promise<PlanetsResponse> {
    let response = await firstValueFrom(
      this.httpService
        .get<PlanetsResponse>(
          `${process.env.SWAPI_URL}/planets${page ? `?page=${page}` : ''}`,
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

  findOne(name: string): Observable<Planet | undefined> {
    return this.httpService
      .get<PlanetsResponse>(`${process.env.SWAPI_URL}/planets`)
      .pipe(
        map((response) => response.data.results),
        map((planets) =>
          planets.find((planet) =>
            planet.name.toLowerCase().includes(name.toLowerCase()),
          ),
        ),
        switchMap((planet) => {
          if (!planet) {
            return of(undefined);
          }
          return this.fetchResidentsForPlanet(planet);
        }),
      );
  }
}
