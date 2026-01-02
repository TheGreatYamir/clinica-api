import {
  IsString,
  IsOptional,
  IsEmail,
  IsBoolean,
  IsDateString,
  IsInt,
} from 'class-validator';

export class CreateClienteDto {
  @IsOptional()
  @IsInt()
  usuario_id?: number;

  @IsString()
  nombres: string;

  @IsString()
  apellidos: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsDateString()
  fecha_nacimiento?: string;

  @IsOptional()
  @IsString()
  sexo?: string;

  @IsOptional()
  @IsBoolean()
  afiliado?: boolean;

  @IsOptional()
  @IsDateString()
  fecha_afiliacion?: string;
}
