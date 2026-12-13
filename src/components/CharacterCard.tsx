import { Button } from '../shared/components/Button'
import { InfoList } from '../shared/components/InfoList'
import { onImgError } from '../shared/helpers/fallback'
import type { Character } from '../shared/types'
import { StatusBadge } from './StatusBadge'

export function CharacterCard({ c, onOpen }: { c: Character; onOpen: (c: Character) => void }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow">
      <img src={c.image} alt={c.name} loading="lazy" onError={onImgError} className="aspect-square w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="truncate text-lg font-semibold">{c.name}</h2>
        <StatusBadge status={c.status} className="text-sm" />
        <InfoList
          className="text-gray-600"
          items={[
            ['Species', c.species],
            ['Gender', c.gender],
            ['Origin', c.origin.name],
            ['Location', c.location.name],
          ]}
        />
        <Button onClick={() => onOpen(c)} className="mt-auto">Профіль</Button>
      </div>
    </article>
  )
}
