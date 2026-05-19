'use client'

import { useEffect, useState } from 'react'
import { Contact } from '@/lib/supabase'
import ContactForm from '@/components/ContactForm'
import ContactList from '@/components/ContactList'

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [fetchError, setFetchError] = useState('')

  async function fetchContacts() {
    const res = await fetch('/api/contacts')
    if (!res.ok) {
      setFetchError('연락처를 불러오는데 실패했습니다.')
      return
    }
    const data = await res.json()
    setContacts(data)
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  async function handleAdd(name: string, phone: string) {
    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (res.ok) await fetchContacts()
  }

  async function handleUpdate(id: string, name: string, phone: string) {
    const res = await fetch(`/api/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (res.ok) await fetchContacts()
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' })
    if (res.ok) await fetchContacts()
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">전화번호부</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            새 연락처 추가
          </h2>
          <ContactForm onAdd={handleAdd} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            연락처 목록 ({contacts.length})
          </h2>
          {fetchError ? (
            <p className="text-red-500 text-sm">{fetchError}</p>
          ) : (
            <ContactList
              contacts={contacts}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </main>
  )
}
