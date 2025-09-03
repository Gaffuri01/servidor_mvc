import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async register(login: string, password: string) {
    const exists = await this.usersRepository.findOne({ where: { login } });
    if (exists) {
      throw new Error('Usuário já existe');
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = this.usersRepository.create({ login, password: passwordHash });
    await this.usersRepository.save(user);
  }

  async validateUser(login: string, password: string): Promise<User | null> {
    const user = await this.usersRepository.findOne({ where: { login } });
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
  
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }
}
