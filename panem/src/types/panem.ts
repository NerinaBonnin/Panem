export interface SignosVitales {
    pulso?: string | number;
    presion?: string;
    oxigeno?: string | number;
    temperatura?: string | number;
    estadoSalud?: string;
}

export interface Tribute {
    id: string | number;
    nombre: string;
    distrito: number | string;
    edicion: number | string;
    estado: string;
    especialidad?: string;
    descripcion?: string;
    imagen?: string;
    signosVitales?: SignosVitales;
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