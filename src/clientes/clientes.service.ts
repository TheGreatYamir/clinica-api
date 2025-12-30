import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ClientesService {
  constructor(private prisma: PrismaService) {}

create(data: any) {
  return this.prisma.clientes.create({
    data: {
      usuario_id: Number(data.usuario_id),
      nombres: data.nombres,
      apellidos: data.apellidos,
      telefono: data.telefono,
      email: data.email ?? null,

      // 🔥 AQUÍ ESTÁ LA CLAVE
      fecha_nacimiento: data.fecha_nacimiento
        ? new Date(data.fecha_nacimiento + 'T00:00:00.000Z')
        : null,

      sexo: data.sexo,
      afiliado: data.afiliado ?? false,

      fecha_afiliacion: data.afiliado
        ? new Date()
        : null,
    },
  })
}

  findAll() {
    return this.prisma.clientes.findMany({
      orderBy: { created_at: 'desc' },
    })
  }

  findOne(id: number) {
    return this.prisma.clientes.findUnique({
      where: { id },
    });
  }

  update(id: number, data: any) {
    return this.prisma.clientes.update({
      where: { id },
      data: {
        nombres: data.nombres,
        apellidos: data.apellidos,
        telefono: data.telefono,
        email: data.email,
        fecha_nacimiento: data.fecha_nacimiento,
        sexo: data.sexo,
        afiliado: data.afiliado,
        fecha_afiliacion: data.afiliado ? new Date() : null,
      },
    });
  }
}
