import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { map, Observable, switchMap, forkJoin, of, firstValueFrom } from 'rxjs';

import { applyFilters, applySorting, FilterParams } from 'src/utils';
import { Person } from 'src/models/people/interfaces/person.interface';
import { Starship, StarshipsResponse } from './interfaces/starship.interface';

@Injectable()
export class StarshipsService {
  constructor(private readonly httpService: HttpService) {}

  private fetchPilotsForStarship(starship: Starship): Observable<Starship> {
    if (starship.pilots.length === 0) {
      return of({ ...starship, pilots: [] });
    }

    const pilotRequests = starship.pilots.map((pilotUrl: string) =>
      this.httpService
        .get<Person>(pilotUrl)
        .pipe(map((response) => response.data.name)),
    );

    return forkJoin(pilotRequests).pipe(
      map((pilots) => ({
        ...starship,
        pilots: pilots,
      })),
    );
  }

  async findAll(
    sort: string,
    order: 'asc' | 'desc',
    page: string | undefined,
    filters: FilterParams,
  ): Promise<StarshipsResponse> {
    let response = await firstValueFrom(
      this.httpService
        .get<StarshipsResponse>(
          `${process.env.SWAPI_URL}/starships${page ? `?page=${page}` : ''}`,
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

  /**
   * @deprecated Use findOneV1 instead.
   * Migration: Change parameter from 'model' to 'name'.
   */
  findOne(model: string): Observable<Starship | undefined> {
    return this.httpService
      .get<StarshipsResponse>(`${process.env.SWAPI_URL}/starships`)
      .pipe(
        map((response) => response.data.results),
        map((starships) =>
          starships.find((starship) =>
            starship.model.toLowerCase().includes(model.toLowerCase()),
          ),
        ),
        switchMap((starship) => {
          if (!starship) {
            return of(undefined);
          }
          return this.fetchPilotsForStarship(starship);
        }),
      );
  }

  findOneV1(name: string): Observable<Starship | undefined> {
    return this.httpService
      .get<StarshipsResponse>(`${process.env.SWAPI_URL}/starships`)
      .pipe(
        map((response) => response.data.results),
        map((starships) =>
          starships.find((starship) =>
            starship.name.toLowerCase().includes(name.toLowerCase()),
          ),
        ),
        switchMap((starship) => {
          if (!starship) {
            return of(undefined);
          }
          return this.fetchPilotsForStarship(starship);
        }),
      );
  }
}
