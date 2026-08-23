import { createContext, useContext } from 'react'

export type StyleMode = 'editorial' | 'comic'

export const STYLE_STORAGE_KEY = 'style'

export type StyleModeValue = {
  styleMode: StyleMode
  isComic: boolean
  setStyleMode: (mode: StyleMode) => void
  toggleStyleMode: () => void
}

export const StyleModeContext = createContext<StyleModeValue | null>(null)

export function resolveInitialStyle(): StyleMode {
  // Comic mode stays in the codebase but is not the public default.
  return 'editorial'
}

export function useStyleMode() {
  const context = useContext(StyleModeContext)
  if (!context) {
    throw new Error('useStyleMode must be used inside a StyleModeProvider')
  }
  return context
}
