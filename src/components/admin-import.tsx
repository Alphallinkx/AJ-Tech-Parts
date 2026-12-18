'use client'
import { useState } from 'react'
export function AdminImport() {
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()
        setPending(true)
        try {
          const response = await fetch('/api/admin-tools/import', {
            method: 'POST',
            body: new FormData(event.currentTarget),
          })
          const data = await response.json()
          setMessage(
            data.error ||
              `${data.imported} draft rows imported.${data.errors.map((row: { row: number; message: string }) => '\nRow ' + row.row + ': ' + row.message).join('')}`,
          )
        } catch {
          setMessage('The CSV could not be imported.')
        } finally {
          setPending(false)
        }
      }}
    >
      <label htmlFor="catalog-csv">Import product drafts from CSV</label>
      <br />
      <input
        id="catalog-csv"
        name="file"
        type="file"
        accept=".csv"
        required
      />{' '}
      <button type="submit" disabled={pending}>
        {pending ? 'Importing…' : 'Import CSV'}
      </button>
      {message && <pre role="status">{message}</pre>}
    </form>
  )
}
