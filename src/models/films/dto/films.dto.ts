import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

const FILM_SORTABLE_FIELDS = [
  'title',
  'episode_id',
  'director',
  'producer',
  'release_date',
  'created',
];

export class FilmsQueryDto {
  @IsOptional()
  @IsString()
  @IsIn(FILM_SORTABLE_FIELDS, {
    message: `Sort field must be one of: ${FILM_SORTABLE_FIELDS.join(', ')}`,
  })
  sort?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'], { message: 'Order must be either "asc" or "desc"' })
  order?: 'asc' | 'desc';

  @IsOptional()
  @IsString()
  page?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  director?: string;

  @IsOptional()
  @IsString()
  release_date?: string;
}

export class FilmsParamDto {
  @IsString()
  @IsNotEmpty({ message: 'Film title is required' })
  title: string;
}
