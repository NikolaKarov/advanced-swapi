import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

const PEOPLE_SORTABLE_FIELDS = ['name', 'gender', 'birth_year'];

export class PeopleQueryDto {
  @IsOptional()
  @IsString()
  @IsIn(PEOPLE_SORTABLE_FIELDS, {
    message: `Sort field must be one of: ${PEOPLE_SORTABLE_FIELDS.join(', ')}`,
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
  gender?: string;

  @IsOptional()
  @IsString()
  birth_year?: string;
}

export class PeopleParamDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}
