'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  useTheme as useNextTheme,
  type ThemeProviderProps,
} from 'next-themes'

export const THEME_STORAGE_KEY = 'boosting-agency-theme'
export const THEME_USER_CHOICE_KEY = 'boosting-agency-theme-user-choice'

function applyDomTheme(targetTheme: 'dark' | 'light') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (targetTheme === 'light') {
    root.classList.remove('dark')
    root.classList.add('light')
    root.style.colorScheme = 'light'
  } else {
    root.classList.remove('light')
    root.classList.add('dark')
    root.style.colorScheme = 'dark'
  }
}

function DefaultLightThemeSync() {
  const { setTheme, theme, resolvedTheme } = useNextTheme()

  React.useEffect(() => {
    try {
      const userChoice = localStorage.getItem(THEME_USER_CHOICE_KEY)
      const targetTheme: 'dark' | 'light' =
        userChoice === 'dark' ? 'dark' : 'light'

      localStorage.setItem(THEME_STORAGE_KEY, targetTheme)
      applyDomTheme(targetTheme)

      if ((resolvedTheme || theme) !== targetTheme) {
        setTheme(targetTheme)
      }
    } catch {
      applyDomTheme('light')
    }
  }, [setTheme, theme, resolvedTheme])

  return null
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      {...props}
      defaultTheme="light"
      enableSystem={false}
      storageKey={THEME_STORAGE_KEY}
    >
      <DefaultLightThemeSync />
      {children}
    </NextThemesProvider>
  )
}

export function useTheme() {
  try {
    const nextTheme = useNextTheme()
    const setManualTheme = React.useCallback(
      (newTheme: 'dark' | 'light') => {
        try {
          localStorage.setItem(THEME_USER_CHOICE_KEY, newTheme)
          localStorage.setItem(THEME_STORAGE_KEY, newTheme)
          applyDomTheme(newTheme)
        } catch {
          // Ignore storage error
        }
        nextTheme.setTheme(newTheme)
      },
      [nextTheme]
    )

    return {
      ...nextTheme,
      setManualTheme,
    }
  } catch {
    return {
      theme: 'light' as const,
      setTheme: () => {},
      setManualTheme: () => {},
      resolvedTheme: 'light' as const,
      themes: ['light', 'dark'],
      systemTheme: 'light' as const,
    }
  }
}
