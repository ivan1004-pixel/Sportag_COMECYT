import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    // Configuración para leer variables de entorno (útil a futuro)
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Conexión a Base de Datos SQLite
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'sportag.db', // El archivo se creará en la raíz del proyecto
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Auto-carga de entidades
      synchronize: true, // ¡SOLO DESARROLLO! Crea tablas automáticamente
    }),

    // Módulos de la aplicación
    UsersModule,

    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
