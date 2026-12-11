import { useLanguage } from '../context/LanguageContext'

function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage()

    return (
        <div className="flex items-center rounded-full border-2 border-border p-1">
            <button
                onClick={() => setLanguage('te')}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold cursor-pointer ${language === 'te'
                        ? 'bg-brand text-white'
                        : 'text-muted'
                    }`}
            >
                తెలుగు
            </button>

            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold cursor-pointer ${language === 'en'
                        ? 'bg-brand text-white'
                        : 'text-muted'
                    }`}
            >
                EN
            </button>
        </div>
    )
}

export default LanguageSwitcher
