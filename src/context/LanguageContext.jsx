import { createContext, useContext, useState } from 'react'
import { content } from '../data/content'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr')

  const t = content[lang]
  const toggle = () => setLang(l => l === 'fr' ? 'en' : 'fr')

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
