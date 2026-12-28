import { ApiProperty } from '@nestjs/swagger';

export class Espacio_academicoDto {
  _id: string;

  @ApiProperty()
  readonly nombre: string;

  @ApiProperty({ required: false })
  readonly codigo?: string;

  @ApiProperty({ required: true })
  readonly plan_estudio_id: string;

  @ApiProperty({ required: false })
  readonly prefijo_plan?: string;

  @ApiProperty({ required: false })
  readonly consecutivo?: number;

  @ApiProperty({ required: true })
  readonly proyecto_academico_id: number; //pk sql

  @ApiProperty()
  readonly creditos: number;

  @ApiProperty()
  readonly distribucion_horas: Object;

  @ApiProperty()
  readonly tipo_espacio_id: number; //pk sql

  @ApiProperty()
  readonly clasificacion_espacio_id: number; //pk sql

  @ApiProperty()
  readonly enfoque_id: number; //pk sql

  @ApiProperty()
  readonly modalidad_id: number; //pk sql

  @ApiProperty()
  readonly espacios_requeridos: Object;

  @ApiProperty()
  readonly grupo: string;

  @ApiProperty()
  readonly inscritos: number;

  @ApiProperty()
  readonly periodo_id: number; //pk sql

  @ApiProperty()
  readonly docente_id: number; //pk sql

  @ApiProperty()
  readonly grupo_estudio_id: string;

  @ApiProperty({ required: false })
  readonly espacio_academico_padre?: string;

  @ApiProperty()
  readonly soporte_documental: Object;

  @ApiProperty()
  readonly estado_aprobacion_id: string;

  @ApiProperty()
  readonly observacion: string;

  @ApiProperty()
  readonly espacio_modular: boolean;

  @ApiProperty()
  readonly lista_modular_docentes: number[];

  @ApiProperty()
  readonly agrupacion_espacios_id: string;

  @ApiProperty()
  activo: boolean;

  @ApiProperty()
  fecha_creacion: Date;

  @ApiProperty()
  fecha_modificacion: Date;
}
