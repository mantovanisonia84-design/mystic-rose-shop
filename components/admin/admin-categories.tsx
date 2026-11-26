'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useStore } from '@/lib/store'
import type { Category } from '@/lib/types'
import { ICON_NAMES, getIcon } from '@/lib/icons'
import { Modal } from '@/components/overlay'

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function AdminCategories() {
  const { categories, products, saveCategory, deleteCategory } = useStore()
  const [editing, setEditing] = useState<Category | null>(null)

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted-foreground">{categories.length} categorie</h2>
        <button
          onClick={() => setEditing({ id: '', name: '', icon: 'Sparkles' })}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" /> Nuova categoria
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map((c) => {
          const Icon = getIcon(c.icon)
          const count = products.filter((p) => p.categoryId === c.id).length
          return (
            <div key={c.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-medium text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{count} prodotti</p>
              </div>
              <button
                onClick={() => setEditing(c)}
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Modifica"
              >
                <Pencil className="size-4" />
              </button>
              <button
                onClick={() => {
                  if (count > 0) {
                    alert('Sposta o elimina prima i prodotti di questa categoria.')
                    return
                  }
                  if (confirm(`Eliminare "${c.name}"?`)) deleteCategory(c.id)
                }}
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                aria-label="Elimina"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          )
        })}
      </div>

      {editing && (
        <CategoryEditor
          category={editing}
          onClose={() => setEditing(null)}
          onSave={(c) => {
            saveCategory(c)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}

function CategoryEditor({
  category,
  onClose,
  onSave,
}: {
  category: Category
  onClose: () => void
  onSave: (c: Category) => void
}) {
  const [draft, setDraft] = useState<Category>(category)
  const isNew = !category.id

  return (
    <Modal open onClose={onClose} title={isNew ? 'Nuova categoria' : 'Modifica categoria'}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const id = draft.id || slugify(draft.name) || `cat-${Date.now()}`
          onSave({ ...draft, id })
        }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Nome</label>
          <input
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">Icona</label>
          <div className="grid grid-cols-8 gap-2">
            {ICON_NAMES.map((name) => {
              const Icon = getIcon(name)
              const active = draft.icon === name
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setDraft({ ...draft, icon: name })}
                  className={`flex aspect-square items-center justify-center rounded-lg border transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:bg-muted'
                  }`}
                  aria-label={name}
                >
                  <Icon className="size-5" />
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annulla
          </button>
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Salva
          </button>
        </div>
      </form>
    </Modal>
  )
}
