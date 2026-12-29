// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { content } from './content'
import { asked, groups, replies } from './lines'

const group = (id) => groups.find((g) => g.id === id)
const printed = [...Object.values(replies), ...groups.flatMap((g) => [g.title, ...g.lines])]

describe("the lines that the assistant may show", () => {
    it('are the ones in the file that the API reads (after a change in content.js: npm run lines)', () => {
        expect(JSON.parse(readFileSync('api/profile_lines.json', 'utf-8'))).toEqual({ replies, asked, groups })
    })

    it('are written in both languages', () => {
        for (const line of printed) {
            for (const text of [line.en, line.es]) {
                expect(text).toMatch(/^\S.*\S$/)
                expect(text).not.toMatch(/undefined|null|\[object/)
            }
        }
    })

    it('hold each achievement word for word, under the employer that the page gives it', () => {
        for (const job of content.timeline) {
            expect(group(job.id).title.en).toBe(`**${job.company.en}** · ${job.role.en} (${job.period})`)
            expect(group(job.id).lines).toEqual(expect.arrayContaining(job.achievements))
        }
        expect(group('indrive').title.es).toBe('**inDrive LATAM Delivery** · Senior Product & Growth Manager (2022 - 2024)')
        expect(group('nablaops').title.es).toBe('**NablaOps** · Fundador y Líder de Consultoría (2024 - Actualidad)')
    })

    it('hold every certification, degree and language', () => {
        const items = content.certifications.flatMap((c) => c.items)
        expect(group('certifications').lines.map((line) => [line.en, line.es])).toEqual(items.map((item) => [item, item]))
        expect(group('education').lines).toHaveLength(content.education.length)
        expect(group('languages').lines).toEqual(content.footer.languages.items)
    })

    it('hold the four parts of each project, but not the projects that restate a job', () => {
        const alterego = group('alterego')
        // Beside the jobs, a project without its label reads as one: "Fortuna Migration · ... Agent (2026 - Present)".
        expect(alterego.title.en).toBe('Project **AlterEgo** · Dispute-Intake Agent & Policy-as-Code Co-Developer (Factored AI Hackathon 2026)')
        expect(group('fortuna-migration').title.es).toMatch(/^Proyecto \*\*Fortuna Migration\*\* · /)
        expect(alterego.lines.slice(0, 4).map((line) => line.es.split(':')[0])).toEqual(['Situación', 'Tarea', 'Acción', 'Resultado'])
        const description = content.projects.find((p) => p.company.startsWith('AlterEgo')).description
        expect(alterego.lines.slice(0, 4).map((line) => line.en).join(' ')).toBe(description.en)
        expect(groups.filter((g) => g.title.en.includes('inDrive'))).toHaveLength(1)
    })

    it('take the years of experience from the biography', () => {
        const years = group('profile').lines.find((line) => line.en.includes('11+ years'))
        expect(content.about.whoIAm.text.en).toContain(years.en)
        expect(content.about.whoIAm.text.es).toContain(years.es)
    })

    it('answer each suggested question with the lines that state what it asks for', () => {
        const states = { ai: 'AI agents', datalakehouse: 'data lakehouse', growth: '1.5x GMV', roles: 'Target roles' }
        expect(content.chat.suggestions.map((s) => s.id)).toEqual(Object.keys(states))
        for (const { id, en, es, lines } of content.chat.suggestions) {
            const text = lines.map((name) => {
                const [of, number] = name.split('.')
                return group(of).lines[number - 1].en
            })
            expect(text[0]).toContain(states[id])
            expect(asked[en]).toEqual({ language: 'en', lines })
            expect(asked[es]).toEqual({ language: 'es', lines })
        }
    })

    it('name each certification by its words: in a list of 28, the model once took the number of the one beside it', () => {
        const ids = group('certifications').lines.map((line) => line.id)
        expect(ids).toContain('project-management-professional-pmp-pmi')
        expect(ids).toContain('certified-scrum-master')
        expect(ids).toContain('six-sigma-green-belt')
        // Asked for his Google certifications, the model left out the one whose name did not say Google.
        expect(ids).toContain('data-analysis-with-r-google')
        expect(new Set(ids).size).toBe(ids.length)
        ids.forEach((id) => expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/))
    })

    it('have one short name for each group', () => {
        const ids = groups.map((g) => g.id)
        expect(new Set(ids).size).toBe(ids.length)
        ids.forEach((id) => expect(id).toMatch(/^[a-z][a-z-]*$/))
    })

    it('leave the recommendations out', () => {
        const text = JSON.stringify(groups)
        content.recommendations.forEach((r) => expect(text).not.toContain(r.name))
    })
})
