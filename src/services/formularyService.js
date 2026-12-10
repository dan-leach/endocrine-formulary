/**
 * Formulary data service.
 *
 * Every function is async and returns plain objects, so the components already
 * work the way they will with a real API. To switch to a backend, replace the
 * bodies with fetch calls, for example:
 *
 *   const res = await fetch(`${API_BASE}/monographs/${id}`)
 *   if (!res.ok) throw new Error('Monograph not found')
 *   return res.json()
 */
import { monographs, draftEntries, categories } from '@/data/index.js'

// Simulate a small amount of network latency so loading states are visible.
const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms))

const toListItem = (m) => ({
  id: m.id,
  name: m.name,
  commonName: m.commonName,
  category: m.category,
  status: m.status,
  summary: m.summary,
  lastReviewed: m.lastReviewed
})

function allEntries() {
  return [...monographs.map(toListItem), ...draftEntries].sort((a, b) => a.name.localeCompare(b.name))
}

export async function listCategories() {
  await delay()
  const entries = allEntries()
  return categories.map((c) => ({
    ...c,
    count: entries.filter((e) => e.category === c.id && e.status === 'published').length
  }))
}

export async function getCategory(id) {
  await delay()
  const category = categories.find((c) => c.id === id)
  if (!category) return null
  return { ...category, entries: allEntries().filter((e) => e.category === id) }
}

export async function listMonographs() {
  await delay()
  return allEntries()
}

export async function getMonograph(id) {
  await delay()
  const m = monographs.find((x) => x.id === id)
  if (m) return structuredClone(m)
  const draft = draftEntries.find((x) => x.id === id)
  return draft ? { ...draft } : null
}

export async function searchMonographs(query) {
  await delay()
  const q = query.trim().toLowerCase()
  if (!q) return []
  return monographs
    .filter((m) => {
      const haystack = [
        m.name,
        m.commonName,
        m.drugClass,
        ...(m.synonyms || []),
        ...m.indications.map((i) => i.title)
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
    .map(toListItem)
    .concat(draftEntries.filter((d) => d.name.toLowerCase().includes(q)))
}

export async function recentlyUpdated(limit = 3) {
  await delay()
  return monographs
    .map(toListItem)
    .sort((a, b) => b.lastReviewed.localeCompare(a.lastReviewed))
    .slice(0, limit)
}
