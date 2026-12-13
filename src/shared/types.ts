export type Character = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  type: string
  gender: string
  origin: { name: string }
  location: { name: string }
  image: string
  episode: string[]
  created: string
}

export type CharactersResponse = {
  info: { count: number; pages: number; next: string | null; prev: string | null }
  results: Character[]
}
