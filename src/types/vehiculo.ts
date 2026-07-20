//vehiculo.ts
export type EstadoVehiculo = "disponible" | "ocupado";

export interface Vehiculo {
  id: string;
  marca?: string;      
  modelo: string;
  placa: string;
  isDisponible: boolean;
  estado: EstadoVehiculo;
  conductorId?: string | null;
  viajeActivoId?: string | null;
  
}
