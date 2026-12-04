import { useEffect, useState } from 'react';
import panemData from '../data/PanemData.json';
import type { Boletin, PanemData, Tribute } from '../types/panem';
import '../styles/DashboardPage.css';

const data = panemData as PanemData;
const HERO_TITLE = 'CAPITOL CENTRAL DATABASE // ACCESO RESTRINGIDO';

// 1. Función pura fuera del componente: filtra los vencedores y elige uno al azar
function pickRandomVictor(tributes: Tribute[]): Tribute | null {
    const victors = tributes.filter((tribute) => tribute.estado.trim().toLowerCase() === 'vencedor');

    if (victors.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * victors.length);
    return victors[randomIndex];
}

export function DashboardPage() {
    // 2. Estado para el efecto de escritura del título
    const [typedTitle, setTypedTitle] = useState('');

    // 3. Estado inicializado una sola vez al montar el componente
    //    (no cambia mientras se va escribiendo `typedTitle`)
    const [featuredVictor] = useState<Tribute | null>(() =>
        pickRandomVictor(data.tributos)
    );

    useEffect(() => {
        if (typedTitle.length >= HERO_TITLE.length) return;

        const timeout = setTimeout(() => {
        setTypedTitle(HERO_TITLE.slice(0, typedTitle.length + 1));
        }, 45);

        return () => clearTimeout(timeout);
    }, [typedTitle]);

    // 4. Desestructuramos las métricas de `data.metaEstadisticas`
    const {
        edicionesRegistradas,
        distritosEnProduccion,
        vasallajesRealizados,
    } = data.metaEstadisticas;


    return (
        <section className="dashboard">
        <header className="dashboard__hero">
            <p className="dashboard__eyebrow">NIVEL DE ACCESO: OBSERVADOR // SESIÓN VERIFICADA</p>
            <h1 className="dashboard__title" aria-label={HERO_TITLE}>
            {typedTitle}
            <span className="typing-cursor" aria-hidden="true">_</span>
            </h1>
        </header>

        <section className="stats-grid" aria-label="Estadísticas generales del sistema">
            <article className="stat-card">
            <span className="stat-card__label">EDICIONES REGISTRADAS</span>
            <strong className="stat-card__value">{edicionesRegistradas}</strong>
            </article>

            <article className="stat-card">
            <span className="stat-card__label">DISTRITOS ACTIVOS</span>
            <strong className="stat-card__value">{distritosEnProduccion}</strong>
            </article>

            <article className="stat-card">
            <span className="stat-card__label">VASALLAJES DE LOS 25</span>
            <strong className="stat-card__value">{vasallajesRealizados}</strong>
            </article>
        </section>
        {featuredVictor && (
            <section className="hud-panel" aria-labelledby="victor-heading">
            <h2 id="victor-heading" className="hud-panel__title">
                EXPEDIENTE DESTACADO // ALEATORIO
            </h2>

            <article id="featured-victor" className="victor-card">
                <div className="victor-card__scan">
                {featuredVictor.imagen && (
                    <img
                    src={featuredVictor.imagen}
                    alt={`Retrato de ${featuredVictor.nombre}`}
                    />
                )}
                <span className="victor-card__scan-label">
                    SCAN BIOMÉTRICO · D-{featuredVictor.distrito}
                </span>
                </div>

                <div className="victor-card__body">
                <header className="victor-card__header">
                    <h3>{featuredVictor.nombre}</h3>
                    <span className="badge badge--success">{featuredVictor.estado}</span>
                </header>

                <p className="victor-card__desc">{featuredVictor.descripcion}</p>

                <dl className="vitals">
                    <div className="vitals__item">
                    <dt>DISTRITO</dt>
                    <dd>{featuredVictor.distrito}</dd>
                    </div>

                    <div className="vitals__item">
                    <dt>EDICIÓN</dt>
                    <dd>{featuredVictor.edicion}</dd>
                    </div>

                    <div className="vitals__item">
                    <dt>ESPECIALIDAD</dt>
                    <dd>{featuredVictor.especialidad}</dd>
                    </div>
                </dl>
                </div>
            </article>
            </section>
        )}

        <section className="hud-panel" aria-labelledby="bulletins-heading">
            <h2 id="bulletins-heading" className="hud-panel__title">
            BOLETÍN DEL ESTADO
            </h2>

            <ul className="bulletins-list">
            {data.boletines.map((boletin: Boletin, index: number) => (
                <li key={boletin.id ?? `boletin-${index}`} className="bulletin-item">
                {boletin.nivel && (
                    <span className="bulletin-item__level">[{boletin.nivel}]</span>
                )}
                {boletin.titulo && (
                    <strong className="bulletin-item__title">{boletin.titulo}: </strong>
                )}
                <span className="bulletin-item__text">{boletin.mensaje ?? ''}</span>
                </li>
            ))}
            </ul>
        </section>
        </section>
    );
}