import { Injectable } from '@nestjs/common';

import { Role } from 'src/enums/role.enum';

export type User = {
  userId: number;
  username: string;
  password: string;
  roles: Role[];
};

@Injectable()
export class UsersService {
  // TODO: replace with a real database
  private readonly users: User[] = [
    {
      userId: 1,
      username: 'vasko',
      password: 'qwerty',
      roles: [Role.User],
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guessme',
      roles: [Role.User],
    },
    {
      userId: 3,
      username: 'niki',
      password: '123456',
      roles: [Role.Admin],
    },
  ];

  findOne(username: string): User | undefined {
    return this.users.find((user) => user.username === username);
  }
}
