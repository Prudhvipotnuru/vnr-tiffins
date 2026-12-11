import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(
        () => localStorage.getItem('vnr-language') || 'te'
    )

    useEffect(() => {
        localStorage.setItem('vnr-language', language)
        document.documentElement.lang = language
    }, [language])

    const content = translations[language]

    return (
        <LanguageContext.Provider
            value={{ language, setLanguage, content }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    return useContext(LanguageContext)
}
