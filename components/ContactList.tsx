'use client'

import { useState } from 'react'
import { Contact } from '@/lib/supabase'

type Props = {
  contacts: Contact[]
  onUpdate: (id: string, name: string, phone: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function ContactList({ contacts, onUpdate, onDelete }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [loading, setLoading] = useState(false)

  function startEdit(contact: Contact) {
    setEditingId(contact.id)
    setEditName(contact.name)
    setEditPhone(contact.phone)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  async function handleSave(id: string) {
    if (!editName.trim() || !editPhone.trim()) return
    setLoading(true)
    await onUpdate(id, editName.trim(), editPhone.trim())
    setEditingId(null)
    setLoading(false)
  }

  async function handleDelete(id: string) {
    if (!window.confirm('정말 삭제하시겠습니까?')) return
    await onDelete(id)
  }

  if (contacts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        등록된 연락처가 없습니다.
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-100">
      {contacts.map((contact) => (
        <div key={contact.id} className="py-4">
          {editingId === contact.id ? (
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="이름"
              />
              <input
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="전화번호"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleSave(contact.id)}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  저장
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
                >
                  취소
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{contact.name}</p>
                <p className="text-sm text-gray-500">{contact.phone}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(contact)}
                  className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(contact.id)}
                  className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                >
                  삭제
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
