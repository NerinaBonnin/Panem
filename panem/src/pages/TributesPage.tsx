import { useEffect, useMemo, useRef, useState } from 'react';
import panemData from '../data/PanemData.json';
import type { PanemData, Tribute } from '../types/panem';
import '../styles/TributesPage.css';

const data = panemData as PanemData;

function getStatusModifier(status: string): string {
    const normalized = status.trim().toLowerCase();
    if (normalized.includes('vencedor')) return 'tribute-status--vencedor';
    if (normalized.includes('caíd') || normalized.includes('caid') || normalized.includes('fallec')) {
        return 'tribute-status--caido';
    }
    return '';
    }

    export function TributesPage() {
    const [selectedStatus, setSelectedStatus] = useState<string>('TODOS');
    const [selectedDistrict, setSelectedDistrict] = useState<string>('TODOS');
    const [selectedTribute, setSelectedTribute] = useState<Tribute | null>(null);

    const dialogRef = useRef<HTMLDialogElement | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (selectedTribute && !dialog.open) {
        dialog.showModal();
        } else if (!selectedTribute && dialog.open) {
        dialog.close();
        }
    }, [selectedTribute]);

    const statusOptions = useMemo(() => {
        const unique = Array.from(
        new Set(data.tributos.map((t) => t.estado.trim()).filter(Boolean))
        );
        return ['TODOS', ...unique];
    }, []);

    const districtOptions = useMemo(() => {
        const unique = Array.from(
        new Set(data.tributos.map((t) => String(t.distrito).trim()).filter(Boolean))
        ).sort((a, b) => Number(a) - Number(b));
        return ['TODOS', ...unique];
    }, []);

    const filteredTributes = useMemo(() => {
        return data.tributos.filter((tribute) => {
        const matchesStatus =
            selectedStatus === 'TODOS' ||
            tribute.estado.trim().toLowerCase() === selectedStatus.toLowerCase();

        const matchesDistrict =
            selectedDistrict === 'TODOS' ||
            String(tribute.distrito).trim() === selectedDistrict;

        return matchesStatus && matchesDistrict;
        });
    }, [selectedStatus, selectedDistrict]);

    return (
        <main id="main-content" className="tributes-page">
        <section className="page-heading container">
            <p className="hero__eyebrow">REGISTRO DE TRIBUTOS // TODAS LAS EDICIONES</p>
            <h1>Expedientes de Tributos</h1>
            <p className="page-heading__desc">
            Consultá los expedientes individuales registrados en el sistema. Filtrá por estado
            o distrito de origen para acotar la búsqueda.
            </p>
        </section>

        <section className="container" aria-labelledby="filters-heading">
            <h2 id="filters-heading" className="sr-only">
            Filtros de búsqueda
            </h2>

            <div className="tribute-filters">
            <label className="filter-group">
                <span className="filter-group__label">ESTADO</span>
                <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                >
                {statusOptions.map((status) => (
                    <option key={status} value={status}>
                    {status}
                    </option>
                ))}
                </select>
            </label>

            <label className="filter-group">
                <span className="filter-group__label">DISTRITO</span>
                <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                >
                {districtOptions.map((district) => (
                    <option key={district} value={district}>
                    {district === 'TODOS' ? 'TODOS' : `Distrito ${district}`}
                    </option>
                ))}
                </select>
            </label>

            {(selectedStatus !== 'TODOS' || selectedDistrict !== 'TODOS') && (
                <button
                type="button"
                className="filter-reset-btn"
                onClick={() => {
                    setSelectedStatus('TODOS');
                    setSelectedDistrict('TODOS');
                }}
                >
                LIMPIAR FILTROS
                </button>
            )}
            </div>
        </section>

        <section className="container" aria-labelledby="tributes-heading">
            <h2 id="tributes-heading" className="sr-only">
            Lista de tributos
            </h2>

            <p className="data-label tribute-count" role="status">
            MOSTRANDO {filteredTributes.length} DE {data.tributos.length} EXPEDIENTES
            </p>

            <div id="tribute-grid" className="tribute-grid">
            {filteredTributes.map((tribute) => (
                <article
                key={tribute.id}
                className="tribute-card"
                onClick={() => setSelectedTribute(tribute)}
                >
                <div className="tribute-card__media">
                    {tribute.imagen && (
                    <img
                        src={tribute.imagen}
                        alt={`Retrato de ${tribute.nombre}`}
                    />
                    )}
                    <span className="tribute-card__tag">D-{tribute.distrito}</span>
                </div>

                <div className="tribute-card__body">
                    <h3 className="tribute-card__name">{tribute.nombre}</h3>
                    <p className="tribute-card__meta">
                    Distrito {tribute.distrito} · Edición {tribute.edicion}
                    </p>
                    <div className="tribute-card__footer">
                    <span
                        className={`tribute-status ${getStatusModifier(tribute.estado)}`}
                    >
                        {tribute.estado}
                    </span>
                    </div>
                </div>
                </article>
            ))}
            </div>
        </section>

        <footer className="container tributes-footer">
            <p className="data-label">
            PANEM CENTRAL INTELLIGENCE SYSTEM &copy; 75 A.T. — Uso interno exclusivo
            </p>
        </footer>

        <dialog
            ref={dialogRef}
            id="tribute-modal"
            className="tribute-modal"
            onClose={() => setSelectedTribute(null)}
            onClick={(e) => {
            if (e.target === dialogRef.current) {
                setSelectedTribute(null);
            }
            }}
        >
            {selectedTribute && (
            <div id="tribute-modal-content">
                <header className="tribute-modal__header">
                <div>
                    <span className="hero__eyebrow">
                    FICHA BIOMÉTRICA // DISTRITO {selectedTribute.distrito}
                    </span>
                    <h2>{selectedTribute.nombre}</h2>
                </div>
                <button
                    type="button"
                    className="tribute-modal__close"
                    onClick={() => setSelectedTribute(null)}
                >
                    CERRAR [ESC]
                </button>
                </header>

                {selectedTribute.descripcion && (
                <p className="tribute-modal__desc">{selectedTribute.descripcion}</p>
                )}

                <div className="tribute-modal__grid">
                <div className="tribute-modal__box">
                    <span>ESTADO</span>
                    <strong>{selectedTribute.estado}</strong>
                </div>
                <div className="tribute-modal__box">
                    <span>EDICIÓN</span>
                    <strong>{selectedTribute.edicion}</strong>
                </div>
                <div className="tribute-modal__box">
                    <span>ESPECIALIDAD</span>
                    <strong>{selectedTribute.especialidad ?? 'No registrada'}</strong>
                </div>
                {selectedTribute.signosVitales?.pulso && (
                    <div className="tribute-modal__box">
                    <span>PULSO</span>
                    <strong>{selectedTribute.signosVitales.pulso}</strong>
                    </div>
                )}
                {selectedTribute.signosVitales?.presion && (
                    <div className="tribute-modal__box">
                    <span>PRESIÓN</span>
                    <strong>{selectedTribute.signosVitales.presion}</strong>
                    </div>
                )}
                {selectedTribute.signosVitales?.oxigeno && (
                    <div className="tribute-modal__box">
                    <span>OXÍGENO</span>
                    <strong>{selectedTribute.signosVitales.oxigeno}</strong>
                    </div>
                )}
                </div>
            </div>
            )}
        </dialog>
        </main>
    );
}