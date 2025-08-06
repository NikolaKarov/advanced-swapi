import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

const PLANETS_SORTABLE_FIELDS = ['name', 'rotation_period', 'climate'];

export class PlanetsQueryDto {
  @IsOptional()
  @IsString()
  @IsIn(PLANETS_SORTABLE_FIELDS, {
    message: `Sort field must be one of: ${PLANETS_SORTABLE_FIELDS.join(', ')}`,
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
  name?: string;

  @IsOptional()
  @IsString()
  rotation_period?: string;

  @IsOptional()
  @IsString()
  climate?: string;
}

export class PlanetsParamDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}
