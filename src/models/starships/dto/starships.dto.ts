import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

const STARSHIPS_SORTABLE_FIELDS = ['name', 'model', 'cost_in_credits'];

export class StarshipsQueryDto {
  @IsOptional()
  @IsString()
  @IsIn(STARSHIPS_SORTABLE_FIELDS, {
    message: `Sort field must be one of: ${STARSHIPS_SORTABLE_FIELDS.join(', ')}`,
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
  model?: string;

  @IsOptional()
  @IsString()
  cost_in_credits?: string;
}

/**
 * @deprecated Use StarshipsParamDtoV1 instead.
 * Migration: Change parameter from 'model' to 'name'.
 */
export class StarshipsParamDto {
  @IsString()
  @IsNotEmpty({ message: 'Model is required' })
  model: string;
}

export class StarshipsParamDtoV1 {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}
