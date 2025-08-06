import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { map, Observable, switchMap, forkJoin, of, firstValueFrom } from 'rxjs';

import { Film, FilmsResponse } from './interfaces/film.interface';
import { applyFilters, applySorting, FilterParams } from 'src/utils';
import { Planet } from 'src/models/planets/interfaces/planet.interface';

@Injectable()
export class FilmsService {
  constructor(private readonly httpService: HttpService) {}

  private fetchPlanetsForFilm(film: Film): Observable<Film> {
    if (film.planets.length === 0) {
      return of({ ...film, planets: [] });
    }

    const planetRequests = film.planets.map((planetUrl: string) =>
      this.httpService
        .get<Planet>(planetUrl)
        .pipe(map((response) => response.data.name)),
    );

    return forkJoin(planetRequests).pipe(
      map((planets) => ({
        ...film,
        planets: planets,
      })),
    );
  }

  async findAll(
    sort: string,
    order: 'asc' | 'desc',
    page: string | undefined,
    filters: FilterParams,
  ): Promise<FilmsResponse> {
    let response = await firstValueFrom(
      this.httpService
        .get<FilmsResponse>(
          `${process.env.SWAPI_URL}/films${page ? `?page=${page}` : ''}`,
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

  findOne(title: string): Observable<Film | undefined> {
    return this.httpService
      .get<FilmsResponse>(`${process.env.SWAPI_URL}/films`)
      .pipe(
        map((response) => response.data.results),
        map((films) =>
          films.find((film) =>
            film.title.toLowerCase().includes(title.toLowerCase()),
          ),
        ),
        switchMap((film) => {
          if (!film) {
            return of(undefined);
          }
          return this.fetchPlanetsForFilm(film);
        }),
      );
  }
}
