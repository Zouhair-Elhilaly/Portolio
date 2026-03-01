export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-sm text-muted-foreground">
            Designed & Built by Zouhair
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
