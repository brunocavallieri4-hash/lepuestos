'use client'

import { useSyncExternalStore } from 'react'

export type QuoteItem = { slug: string; name: string; code: string; qty: number }
export type SavedVehicle = { marca: string; modelo: string; anio?: number; label: string }
export type SavedContact = { name: string; whatsapp: string; email: string; vehicle: string }
export type Attribution = { source: string; medium: string; campaign: string; referrer: string; landing: string }

type State = {
  items: QuoteItem[]
  vehicle: SavedVehicle | null
  contact: SavedContact | null
  attribution: Attribution | null
}

const STORAGE_KEY = 'lepuestos:v1'
const EMPTY: State = { items: [], vehicle: null, contact: null, attribution: null }

let state: State = EMPTY
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) }
  } catch {
    state = EMPTY
  }
}

function update(partial: Partial<State>) {
  load()
  state = { ...state, ...partial }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  load()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useQuoteStore() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load()
      return state
    },
    () => EMPTY,
  )
}

export const quoteActions = {
  add(item: Omit<QuoteItem, 'qty'>) {
    load()
    const existing = state.items.find((i) => i.slug === item.slug)
    const items = existing
      ? state.items.map((i) => (i.slug === item.slug ? { ...i, qty: Math.min(i.qty + 1, 20) } : i))
      : [...state.items, { ...item, qty: 1 }]
    update({ items })
  },
  setQty(slug: string, qty: number) {
    load()
    update({ items: state.items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(20, qty)) } : i)) })
  },
  remove(slug: string) {
    load()
    update({ items: state.items.filter((i) => i.slug !== slug) })
  },
  clearItems() {
    update({ items: [] })
  },
  setVehicle(vehicle: SavedVehicle | null) {
    update({ vehicle })
  },
  setContact(contact: SavedContact) {
    update({ contact })
  },
  captureAttribution() {
    load()
    if (state.attribution) return
    const params = new URLSearchParams(window.location.search)
    const referrer = document.referrer
    const fromGoogle = /google\./.test(referrer)
    update({
      attribution: {
        source: params.get('utm_source') ?? (fromGoogle ? 'google' : referrer ? new URL(referrer).hostname : 'directo'),
        medium: params.get('utm_medium') ?? (fromGoogle ? 'organic' : referrer ? 'referral' : 'none'),
        campaign: params.get('utm_campaign') ?? '',
        referrer,
        landing: window.location.pathname,
      },
    })
  },
}
