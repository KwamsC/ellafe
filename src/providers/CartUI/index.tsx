'use client'

import React, { createContext, use, useCallback, useMemo, useState } from 'react'

type CartUIContextValue = {
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  setCartOpen: (open: boolean) => void
}

const CartUIContext = createContext<CartUIContextValue | null>(null)

export const CartUIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({
      isOpen,
      openCart,
      closeCart,
      setCartOpen: setIsOpen,
    }),
    [closeCart, isOpen, openCart],
  )

  return <CartUIContext value={value}>{children}</CartUIContext>
}

export const useCartUI = (): CartUIContextValue => {
  const context = use(CartUIContext)

  if (!context) {
    throw new Error('useCartUI must be used within CartUIProvider')
  }

  return context
}
