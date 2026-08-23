import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  STYLE_STORAGE_KEY,
  StyleModeContext,
  resolveInitialStyle,
} from '../lib/styleMode'
import type { StyleMode } from '../lib/styleMode'

export function StyleModeProvider({ children }: { children: ReactNode }) {
  const [styleMode, setStyleMode] = useState<StyleMode>(resolveInitialStyle)

  useEffect(() => {
    document.documentElement.classList.toggle('style-comic', styleMode === 'comic')
    if (styleMode === 'editorial') {
      window.localStorage.setItem(STYLE_STORAGE_KEY, styleMode)
    }
  }, [styleMode])

  const toggleStyleMode = useCallback(() => {
    setStyleMode((current) => (current === 'comic' ? 'editorial' : 'comic'))
  }, [])

  const value = useMemo(
    () => ({
      styleMode,
      isComic: styleMode === 'comic',
      setStyleMode,
      toggleStyleMode,
    }),
    [styleMode, toggleStyleMode],
  )

  return <StyleModeContext.Provider value={value}>{children}</StyleModeContext.Provider>
}
