import { Injectable, UnauthorizedException } from '@nestjs/common'
import { UsersService } from '../users/users.service'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

async login(email: string, password: string) {
  const user = await this.usersService.findByEmail(email)

  if (!user) {
    throw new UnauthorizedException('Usuario no existe')
  }

  // Acepta password en texto o en hash (para desarrollo)
  const passwordOk =
    user.password === password ||
    (await bcrypt.compare(password, user.password))

  if (!passwordOk) {
    throw new UnauthorizedException('Contraseña incorrecta')
  }

  const payload = {
    userId: user.id,
    email: user.email,
  }

  return {
    message: 'Login correcto',
    access_token: this.jwtService.sign(payload),
  }
}

}
