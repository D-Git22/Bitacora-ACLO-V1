import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export const crearDatosIniciales = async () => {
  try {

    // Crear conductor
    const conductorRef = await addDoc(
      collection(db, "conductores"),
      {
        nombreCompleto: "Juan Pérez",
        estado: "activo",
        tieneViajeActivo: false,
        viajeActivoId: null,
      }
    );


    // Crear vehículo
    const vehiculoRef = await addDoc(
      collection(db, "vehiculos"),
      {
        marca: "Mercedes",
        modelo: "Marcopolo",
        placa: "1234ABC",
        disponible: true,
        estado: "disponible",
        conductorId: null,
        viajeActivoId: null,
      }
    );


    // Crear bitácora
    await addDoc(
      collection(db, "bitacoras"),
      {
        conductorId: conductorRef.id,
        vehiculoId: vehiculoRef.id,

        fechaSalida: Timestamp.now(),
        fechaLlegada: null,

        estadoViaje: "enCurso",

        kmInicio: 0,
        kmFin: null,

        motivo: "Prueba inicial",

        observaciones: "",

        acompananteInterno: "",
        acompananteExterno: "",

        aceptaTerminos: true,

        combustibleMonto: null,
        combustibleFactura: null,

        checklistSalida: {
          licenciaVigente: true,
          herramientasAccesorios: true,
          inspeccionTecnica: true,
          buenEstadoVehiculo: true,
        },
      }
    );


    console.log("✅ Datos iniciales creados correctamente");

  } catch (error) {
    console.error("❌ Error creando datos iniciales:", error);
  }
};
