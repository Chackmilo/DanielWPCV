// The lines that the assistant may show. It writes no text of its own: a model names lines and api/chat.py prints them.
// The API reads them from api/profile_lines.json: after a change here or in content.js, run `npm run lines`.
import { content } from './content.js'
import { STAR_SPLIT_RE } from '../utils/constants.js'

const { about, timeline, projects, skills, education, certifications, footer, nav, chat } = content

const both = (write) => ({ en: write('en'), es: write('es') })
const dates = (period, l) => (l === 'es' ? period.replace('Present', 'Actualidad') : period)
const tools = (tech) => both((l) => `${{ en: 'Tools and methods', es: 'Herramientas y métodos' }[l]}: ${tech.join(', ')}.`)
const slug = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-')
// In a list of 28 the model once took the number of the line beside the right one. These go by the first words of
// their title and the first of their issuer: the model looks for "Google" in the names too.
const inWords = (item) => {
    const [title, issuer = []] = item.split(' · ').map((part) => slug(part).split('-').filter(Boolean))
    return [...new Set([...title.slice(0, 4), ...issuer.slice(0, 1)])].join('-')
}

// "Situation: ... Task: ..." as one line for each part, under its own label.
const parts = (description) => {
    const split = both((l) => description[l].split(STAR_SPLIT_RE).slice(1))
    return [0, 2, 4, 6].map((i) => both((l) => `${split[l][i]} ${split[l][i + 1].trim()}`))
}

const jobs = timeline.map((job) => ({
    id: job.id,
    title: both((l) => `**${job.company[l]}** · ${job.role[l]} (${dates(job.period, l)})`),
    lines: [...job.achievements, ...(chat.lines[job.id] ?? []), tools(job.tech)],
}))

// The cards of RippleNami, NablaOps, inDrive and twinlu restate the job.
const employers = timeline.map((job) => job.company.en)
const ownProjects = projects
    .map((project) => ({ ...project, name: project.company.split(' (')[0], when: project.company.match(/\((.+)\)/)[1] }))
    .filter((project) => !employers.includes(project.name))
    .map((project) => ({
        id: slug(project.name),
        // Beside the jobs, its title alone would read as one more: "... Agent (2026 - Present)".
        title: both((l) => `${{ en: 'Project', es: 'Proyecto' }[l]} **${project.name}** · ${project.title[l]} (${dates(project.when, l)})`),
        lines: [...parts(project.description), tools(project.tech)],
    }))

const { intro, none, rest, hello } = chat.replies
const withEmail = (reply) => both((l) => `${reply[l]} ${about.contact.email}`)
export const replies = { intro, none: withEmail(none), rest: withEmail(rest), hello }

// Visitors use the suggested questions most: they get the lines chosen by hand, without a model or its limits.
export const asked = Object.fromEntries(
    chat.suggestions.flatMap(({ lines, ...text }) => ['en', 'es'].map((language) => [text[language], { language, lines }])))

export const groups = [
    {
        id: 'profile',
        title: both(() => `**${about.headline}**`),
        lines: [
            about.subtitle,
            ...chat.lines.profile,
            both((l) => `${{ en: 'Target roles', es: 'Roles objetivo' }[l]}: ${about.openTo.text[l]}`),
        ],
    },
    {
        id: 'contact',
        title: { en: '**Contact**', es: '**Contacto**' },
        lines: [
            ...chat.lines.contact,
            both(() => `Email: ${about.contact.email} · WhatsApp: ${about.contact.phone}`),
            both(() => `LinkedIn: ${about.contact.linkedin}`),
            both(() => `GitHub: ${about.contact.github}`),
        ],
    },
    { id: 'languages', title: both((l) => `**${footer.languages.title[l]}**`), lines: footer.languages.items },
    ...jobs,
    ...ownProjects,
    { id: 'repositories', title: { en: '**Other repositories**', es: '**Otros repositorios**' }, lines: chat.lines.repositories },
    {
        id: 'skills',
        title: both((l) => `**${nav.skills[l]}**`),
        lines: skills.map((s) => both((l) => `${s.title[l]}: ${s.tools.join(', ')}. ${s.description[l]}`)),
    },
    {
        id: 'education',
        title: both((l) => `**${nav.education[l]}**`),
        lines: education.map((e) => both((l) => `${e.title[l]} · ${e.institution}`)),
    },
    {
        id: 'certifications',
        title: both((l) => `**${nav.certifications[l]}**`),
        lines: certifications.flatMap((c) => c.items).map((item) => ({ id: inWords(item), ...both(() => item) })),
    },
]
