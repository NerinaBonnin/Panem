export interface SignosVitales{
    ritmoCardiaco: number;
    temperaturaF: number;
    presion: string;
}

export type EstadoTributo = 'Vencedor' | 'Caído';

export interface Tribute{
    id: string;
    nombre: string;
    distrito: number;
    edicion: number | string;
    edad: number | string;
    estado: EstadoTributo | string;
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

export interface DashboardAlert {
    id: string;
    level: 'INFO' | 'WARN' | 'CRIT' | string;
    message: string;
}

export interface DashboardStats {
    editionsCount: number;
    activeDistricts: number;
    quarterQuells: number;
    alerts: DashboardAlert[];
}

export interface PanemData {
    dashboardStats: DashboardStats;
    tributes: Tribute[];
    districts: District[];
}