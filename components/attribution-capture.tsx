'use client'

import { useEffect } from 'react'
import { quoteActions } from '@/lib/quote-store'

export function AttributionCapture() {
  useEffect(() => {
    quoteActions.captureAttribution()
  }, [])
  return null
}
