export interface SignosVitales {
    ritmoCardiaco: number;
    temperaturaF: number;
    presion: string;
}

export interface Tribute {
    id: string;
    nombre: string;
    distrito: number;
    edicion: number | string;
    edad: number | string;
    estado: string;
    especialidad: string;
    descripcion: string;
    imagen: string;
    signosVitales: SignosVitales;
}

export interface District {
    id: number;
    nombre: string;
    region: string;
    especialidad: string;
    historia: string;
    vencedoresHistoricos: string[];
}

export interface Boletin {
    id?: string;
    nivel?: string;
    titulo?: string;
    mensaje?: string;
}

export interface MetaEstadisticas {
    edicionesRegistradas: number;
    distritosEnProduccion: number;
    vasallajesRealizados: number;
    ultimaActualizacion: string;
}

export interface PanemData {
    metaEstadisticas: MetaEstadisticas;
    tributos: Tribute[];
    boletines: Boletin[];
    distritos: District[];
}