import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import CareerTimeline from './CareerTimeline'
import { LanguageProvider } from '../context/LanguageContext'

describe('CareerTimeline component', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('renders career milestones including RippleNami, NablaOps, and inDrive', () => {
        render(
            <LanguageProvider>
                <CareerTimeline />
            </LanguageProvider>
        )

        expect(screen.getByText('RippleNami')).toBeInTheDocument()
        expect(screen.getByText('NablaOps')).toBeInTheDocument()
        expect(screen.getByText('inDrive LATAM Delivery')).toBeInTheDocument()
        expect(screen.getByText('twinlu')).toBeInTheDocument()
    })

    it.each([
        ['en', 'PMO, Finance and Strategic Manager', [
            'Land Restitution Unit (URT), Colombia',
            'Office of the Inspector General of Colombia (Procuraduría)',
            'Ministry of Information and Communication Technologies (MinTIC), Colombia',
            'National Planning Department (DNP), Colombia',
            "General Secretariat, Mayor's Office of Bogotá",
            'National Unit for Disaster Risk Management (UNGRD), Colombia',
        ]],
        ['es', 'Gerente de PMO, Finanzas y Estrategia', [
            'Unidad de Restitución de Tierras (URT)',
            'Procuraduría General de la Nación',
            'Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC)',
            'Departamento Nacional de Planeación (DNP)',
            'Secretaría General de la Alcaldía Mayor de Bogotá',
            'Unidad Nacional para la Gestión del Riesgo de Desastres (UNGRD)',
        ]],
    ])('names the public employers in the language of the page (%s)', (lang, role, employers) => {
        localStorage.setItem('lang', lang)
        render(
            <LanguageProvider>
                <CareerTimeline />
            </LanguageProvider>
        )

        expect(screen.getByText(role)).toBeInTheDocument()
        for (const employer of employers) expect(screen.getByText(employer)).toBeInTheDocument()
    })
})
