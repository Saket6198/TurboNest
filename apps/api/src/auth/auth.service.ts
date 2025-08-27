import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly UserService: UserService) {}
  registerUser(createUserDto: CreateUserDto) {
    return this.UserService.create(createUserDto);
  }
}
