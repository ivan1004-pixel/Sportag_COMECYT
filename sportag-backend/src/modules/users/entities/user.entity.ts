import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// Definimos los roles permitidos
export enum UserRole {
  MAESTRO = 'MAESTRO',
  ALUMNO = 'ALUMNO',
}

@Entity('users') // Nombre de la tabla en BD
export class User {
  @PrimaryGeneratedColumn('uuid') // Usamos UUID para mayor seguridad que IDs numéricos
  id: string;

  @Column({ type: 'text' })
  full_name: string;

  @Column({ type: 'text', unique: true }) // El email debe ser único
  email: string;

  @Column({ type: 'text', select: false }) // select: false oculta el password por defecto en las consultas
  password: string;

  @Column({
    type: 'simple-enum',
    enum: UserRole,
    default: UserRole.ALUMNO
  })
  role: UserRole;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}