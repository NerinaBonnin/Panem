import { useMemo, useState } from 'react';
import panemData from '../data/PanemData.json';
import type { District, PanemData } from '../types/panem';
import '../styles/DistrictsPage.css';

const data = panemData as PanemData;

interface DistrictSlide {
    src: string;
    caption: string;
    code: string;
    sector: string;
}

// Acá podés ir agregando las rutas de tus fotos por número de distrito (1 al 13).
// Si un distrito todavía no está en esta lista, busca automáticamente:
// /images/districts/district-{id}-1.jpg ... hasta -4.jpg
const FOTOS_POR_DISTRITO: Record<number, string[]> = {
    1: [
        '/assets/img/districts/district-1-2.jpg',
        '/assets/img/districts/district-1-3.jpg',
        '/assets/img/districts/district-1-1.jpg',
        '/assets/img/districts/district-1-4.jpg',
    ],
    2: [
        '/images/districts/district-2-1.jpg',
        '/images/districts/district-2-2.jpg',
        '/images/districts/district-2-3.jpg',
    ],
    12: [
        '/images/districts/district-12-1.jpg',
        '/images/districts/district-12-2.jpg',
        '/images/districts/district-12-3.jpg',
        '/images/districts/district-12-4.jpg',
    ],
};

function getDistrictGallery(district: District): DistrictSlide[] {
    const manuales = FOTOS_POR_DISTRITO[district.id];
    const base = `/images/districts/district-${district.id}`;

    const fotos = manuales ?? [
        `${base}-1.jpg`,
        `${base}-2.jpg`,
        `${base}-3.jpg`,
        `${base}-4.jpg`,
    ];

    const sectores = [
        'PANORAMA GENERAL',
        'LÍNEA INDUSTRIAL',
        'REGIÓN GEOGRÁFICA',
        'ARCHIVO DE CONTROL',
    ];

    const descripciones = [
        `Vista territorial y núcleo urbano — ${district.nombre}`,
        `Especialidad: ${district.especialidad}`,
        `Entorno en ${district.region}`,
        `Registro histórico y control del Capitolio`,
    ];

    return fotos.map((src, index) => ({
        src,
        code: `SEC-${String(district.id).padStart(2, '0')}-${index + 1}`,
        sector: sectores[index] ?? `VISTA 0${index + 1}`,
        caption: descripciones[index] ?? `${district.nombre} — Registro visual ${index + 1}`,
    }));
    }

    export function DistrictsPage() {
    const districts = data.distritos;

    const [selectedId, setSelectedId] = useState<number | null>(
        () => districts[0]?.id ?? null
    );
    const [slideIndex, setSlideIndex] = useState<number>(0);
    const [brokenSlides, setBrokenSlides] = useState<Record<string, boolean>>({});

    const activeDistrict: District | null = useMemo(() => {
        if (districts.length === 0) return null;
        return districts.find((d) => d.id === selectedId) ?? districts[0];
    }, [districts, selectedId]);

    const gallery = useMemo(() => {
        if (!activeDistrict) return [];
        return getDistrictGallery(activeDistrict);
    }, [activeDistrict]);

    const linkedTributes = useMemo(() => {
        if (!activeDistrict) return [];
        return data.tributos.filter(
        (tribute) => Number(tribute.distrito) === activeDistrict.id
        );
    }, [activeDistrict]);

    const totalSlides = gallery.length;
    const currentSlide = gallery[slideIndex] ?? null;
    const slideKey = currentSlide ? `${activeDistrict?.id}-${slideIndex}` : '';
    const isBroken = slideKey ? Boolean(brokenSlides[slideKey]) : false;

    const handleSelectDistrict = (id: number) => {
        setSelectedId(id);
        setSlideIndex(0);
    };

    const handlePrev = () => {
        if (totalSlides === 0) return;
        setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };

    const handleNext = () => {
        if (totalSlides === 0) return;
        setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    };

    return (
        <main id="main-content" className="districts-page">
        <section className="page-heading container">
            <p className="hero__eyebrow">PANEM CENTRAL INTELLIGENCE // SECTOR TERRITORIAL</p>
            <h1>Registro de Distritos</h1>
            <p className="page-heading__desc">
            Explorá cada distrito mediante su dossier visual, región operativa, historia,
            vencedores y expedientes registrados.
            </p>
        </section>

        <section
            className="container districts-selector-section"
            aria-label="Selector de distritos"
        >
            <div className="districts-selector">
            {districts.map((district) => {
                const isSelected = activeDistrict?.id === district.id;

                return (
                <button
                    key={district.id}
                    type="button"
                    className={`district-tab ${isSelected ? 'district-tab--active' : ''}`}
                    onClick={() => handleSelectDistrict(district.id)}
                >
                    <span>D-{String(district.id).padStart(2, '0')}</span>
                    <small>{district.nombre}</small>
                </button>
                );
            })}
            </div>
        </section>

        {activeDistrict && currentSlide && (
            <section className="container dossier-layout" aria-label="Dossier del distrito">
            <header className="dossier-header hud-panel">
                <div className="dossier-header__main">
                <span className="dossier-code">
                    DOSSIER D-{String(activeDistrict.id).padStart(2, '0')} // {activeDistrict.region}
                </span>
                <h2>{activeDistrict.nombre}</h2>
                </div>

                <div className="dossier-header__tags">
                <span className="dossier-tag">{activeDistrict.especialidad}</span>
                <span className="dossier-tag dossier-tag--muted">
                    VENCEDORES: {activeDistrict.vencedoresHistoricos.length}
                </span>
                </div>
            </header>

            <div className="dossier-grid">
                <div className="dossier-gallery-panel hud-panel">
                <div className="dossier-gallery__topbar">
                    <span>{currentSlide.code}</span>
                    <span>{currentSlide.sector}</span>
                    <span>
                    {String(slideIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')}
                    </span>
                </div>

                <div className="dossier-gallery__viewport">
                    <button
                    type="button"
                    className="dossier-arrow dossier-arrow--left"
                    onClick={handlePrev}
                    aria-label="Foto anterior del distrito"
                    >
                    ‹
                    </button>

                    <div className="dossier-gallery__canvas">
                    {!isBroken ? (
                        <img
                        src={currentSlide.src}
                        alt={currentSlide.caption}
                        className="dossier-gallery__img"
                        onError={() =>
                            setBrokenSlides((prev) => ({ ...prev, [slideKey]: true }))
                        }
                        />
                    ) : (
                        <div className="dossier-gallery__fallback">
                        <span className="dossier-code">{currentSlide.code}</span>
                        <h3>{activeDistrict.nombre}</h3>
                        <p>{currentSlide.caption}</p>
                        <small>
                            Guardá la imagen en <code>public{currentSlide.src}</code>
                        </small>
                        </div>
                    )}
                    </div>

                    <button
                    type="button"
                    className="dossier-arrow dossier-arrow--right"
                    onClick={handleNext}
                    aria-label="Foto siguiente del distrito"
                    >
                    ›
                    </button>
                </div>

                <div className="dossier-gallery__bottom">
                    <p className="dossier-gallery__caption">{currentSlide.caption}</p>

                    <div className="dossier-dots" role="tablist" aria-label="Fotos del distrito">
                    {gallery.map((slide, idx) => (
                        <button
                        key={slide.code}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIndex}
                        className={`dossier-dot ${idx === slideIndex ? 'dossier-dot--active' : ''}`}
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Ir a foto ${idx + 1}`}
                        />
                    ))}
                    </div>
                </div>
                </div>

                <aside className="dossier-side-stack">
                <article className="dossier-box hud-panel">
                    <h3>REGISTRO HISTÓRICO</h3>
                    <p className="dossier-story">{activeDistrict.historia}</p>
                </article>

                <article className="dossier-box hud-panel">
                    <h3>VENCEDORES HISTÓRICOS</h3>
                    {activeDistrict.vencedoresHistoricos.length > 0 ? (
                    <ul className="dossier-victors">
                        {activeDistrict.vencedoresHistoricos.map((victor) => (
                        <li key={victor} className="dossier-victor-item">
                            {victor}
                        </li>
                        ))}
                    </ul>
                    ) : (
                    <p className="dossier-empty">
                        Sin vencedores históricos registrados.
                    </p>
                    )}
                </article>
                </aside>
            </div>

            <section
                className="dossier-tributes-panel hud-panel"
                aria-label="Tributos del distrito"
            >
                <div className="dossier-tributes-panel__head">
                <h3>EXPEDIENTES DE TRIBUTOS VINCULADOS</h3>
                <span className="dossier-code">
                    TOTAL: {String(linkedTributes.length).padStart(2, '0')}
                </span>
                </div>

                {linkedTributes.length > 0 ? (
                <ul className="dossier-tributes-grid">
                    {linkedTributes.map((tribute) => (
                    <li key={tribute.id} className="dossier-tribute-card">
                        <strong>{tribute.nombre}</strong>
                        <span>
                        Edición {tribute.edicion} · {tribute.estado}
                        </span>
                    </li>
                    ))}
                </ul>
                ) : (
                <p className="dossier-empty">
                    No hay tributos cargados para este distrito en PanemData.json.
                </p>
                )}
            </section>
            </section>
        )}
        </main>
    );
}