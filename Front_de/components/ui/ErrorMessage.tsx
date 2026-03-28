type Props = {
  message: string
}

export function ErrorMessage({ message }: Props) {
  if (!message) return null

  return (
    <div className="mt-4 px-4 py-3 rounded-xl bg-red-500/10 text-red-500 text-sm font-medium animate-fade-in">
      {message}
    </div>
  )
}