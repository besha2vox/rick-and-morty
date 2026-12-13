const tones = {
  dark: 'bg-black/60 text-white hover:bg-black/80', // over a photo
  light: 'text-gray-500 hover:bg-gray-100',
}

// closes the dialog it sits in; place it inside <Modal>
export function CloseButton({ tone = 'light' }: { tone?: keyof typeof tones }) {
  return (
    <button
      onClick={(e) => e.currentTarget.closest('dialog')?.close()}
      aria-label="Закрити"
      className={`absolute top-2 right-2 size-8 rounded-full ${tones[tone]}`}
    >
      ✕
    </button>
  )
}
