import * as AlertDialog from '@radix-ui/react-alert-dialog'
import './ui.css'

// Dialog konfirmasi (pengganti window.confirm / alert)
export default function ConfirmDialog({
  open, onOpenChange, title, description, confirmLabel = 'Hapus', onConfirm, busy = false, error = '',
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="dialog-overlay" />
        <AlertDialog.Content className="dialog">
          <AlertDialog.Title className="dialog-title">{title}</AlertDialog.Title>
          <AlertDialog.Description className="dialog-desc">{description}</AlertDialog.Description>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="dialog-actions">
            <AlertDialog.Cancel asChild>
              <button className="btn btn-tonal" disabled={busy}>Batal</button>
            </AlertDialog.Cancel>
            {/* tombol biasa (bukan AlertDialog.Action) agar dialog tetap terbuka selama proses hapus */}
            <button className="btn btn-danger-solid" onClick={onConfirm} disabled={busy}>
              {busy ? 'Menghapus…' : confirmLabel}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}