import { useEffect, useState } from 'react'
import { clients as staticClients, type Client } from '@/data/company'

const API_URL = '/backend/api/clients.php'

export function useClients() {
  const [clients, setClients] = useState<Client[]>(staticClients)

  useEffect(() => {
    let cancelled = false

    fetch(API_URL)
      .then((r) => r.json())
      .then((rows: Record<string, string>[]) => {
        if (cancelled) return
        const mapped: Client[] = rows.map((r) => ({
          name: r.name,
          logo: r.logo || '',
        }))
        if (mapped.length > 0) setClients(mapped)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  return clients
}
