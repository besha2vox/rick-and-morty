import { CloseButton } from '../shared/components/CloseButton'
import { InfoList } from '../shared/components/InfoList'
import { Modal } from '../shared/components/Modal'
import { onImgError } from '../shared/helpers/fallback'
import type { Character } from '../shared/types'
import { StatusBadge } from './StatusBadge'

export function CharacterModal({ c, onClose }: { c: Character | null; onClose: () => void }) {
  const rows: [string, string][] = c
    ? [
        ['Species', c.species],
        ...(c.type ? ([['Type', c.type]] as [string, string][]) : []),
        ['Gender', c.gender],
        ['Origin', c.origin.name],
        ['Location', c.location.name],
        ['Episodes', String(c.episode.length)],
        ['Created', new Date(c.created).toLocaleDateString('uk-UA')],
      ]
    : []

  return (
    <Modal open={!!c} onClose={onClose} labelledBy="char-title" className="max-w-md">
      {c && (
        <>
          <CloseButton tone="dark" />
          <img key={c.id} src={c.image} alt={c.name} onError={onImgError} className="w-full" />
          <div className="space-y-2 p-5">
            <h2 id="char-title" className="text-2xl font-bold">{c.name}</h2>
            <StatusBadge status={c.status} />
            <InfoList items={rows} className="text-gray-700" />
          </div>
        </>
      )}
    </Modal>
  )
}
