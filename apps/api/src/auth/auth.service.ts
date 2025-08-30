import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto, loginUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';
import { verify } from 'argon2';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly UserService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(createUserDto: CreateUserDto) {
    const user = await this.UserService.findByEmail(createUserDto?.email);
    if (user) {
      throw new ConflictException('User with this email already exists');
    }
    return await this.UserService.create(createUserDto);
  }

  async validateUser(loginUserDto: loginUserDto) {
    const user = await this.UserService.findByEmail(loginUserDto.email);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const isPasswordValid = await verify(user.password, loginUserDto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return { id: user.id, name: user.name };
  }

  async login(loginUserDto: loginUserDto) {
    console.log(process.env.JWT_SECRET);
    const user = await this.validateUser(loginUserDto);
    const payload = { email: loginUserDto.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: user,
    };
  }

  async findUserById(id: string) {
    return await this.UserService.findById(id);
  }
}
