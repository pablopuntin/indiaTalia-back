//refactor
import { Injectable, BadRequestException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, password, firstname, lastname } = registerDto;

    if (!firstname || !lastname)
      throw new BadRequestException('El nombre del usuario es requerido');

    // hash del password
    const hashedPassword = await bcrypt.hash(password, 10);

    // crear usuario con rol por defecto
    await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
      authMethodCheck: true,
    });

    return { message: 'Usuario registrado con éxito' };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.usersService.findByEmail(email);
    console.log("🟦 Usuario encontrado:", user);


    if (!user)
      throw new BadRequestException('Email o Password inválido');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      throw new BadRequestException('Email o Password inválido');

    const payload = {
      sub: user.id,
      name: user.firstname,
      roles: user.roles?.map(r => r.name),
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.firstname,
        roles: user.roles.map(r => r.name),
      },
    };
  }
}
