import { useEffect, useState } from 'react'
import { projects as staticProjects, type Project } from '@/data/company'

const API_URL = '/backend/api/projects.php'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(staticProjects)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetch(API_URL)
      .then((r) => r.json())
      .then((rows: Record<string, string>[]) => {
        if (cancelled) return
        const mapped: Project[] = rows.map((r) => ({
          title: r.title,
          client: r.client,
          year: r.year ?? '',
          value: r.value || undefined,
          category: r.category as Project['category'],
          type: (r.type as Project['type']) || 'Consultancy',
          location: r.location ?? '',
          summary: r.summary ?? '',
          image: r.image || undefined,
        }))
        setProjects(mapped)
      })
      .catch(() => {
        // API unavailable — keep static data
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { projects, loading }
}
