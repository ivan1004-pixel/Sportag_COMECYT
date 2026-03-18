import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // --- Método 1: Crear Usuario (Registro) ---
  async create(createUserDto: CreateUserDto): Promise<User> {
    const { password, ...userData } = createUserDto;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.userRepository.create({
      ...userData,
      password: hashedPassword,
    });

    try {
      await this.userRepository.save(user);
      
      const { password: _, ...result } = user;
      return result as User;

    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        throw new ConflictException('El email ya está registrado');
      }
      throw new InternalServerErrorException();
    }
  }

  // --- Método 2: Buscar por Email (Login) ---
  // CORRECCIÓN: Cambiamos 'Promise<User | undefined>' a 'Promise<User | null>'
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ 
      where: { email },
      select: ['id', 'email', 'password', 'role', 'full_name'] 
    });
  }
}