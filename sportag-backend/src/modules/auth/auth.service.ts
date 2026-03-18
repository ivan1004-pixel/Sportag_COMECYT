import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // 1. Validar usuario y contraseña
  async validateUser(email: string, pass: string): Promise<any> {
    // Buscamos al usuario por email (necesitamos añadir un método en UsersService para esto)
    const user = await this.usersService.findByEmail(email); 
    
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // 2. Generar el Token JWT
  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: user, // Devolvemos también los datos del usuario para el frontend
    };
  }
}