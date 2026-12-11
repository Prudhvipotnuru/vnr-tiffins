import { NavLink } from 'react-router-dom'
import {
    Home,
    Utensils,
    ClipboardList,
    Phone,
} from 'lucide-react'

import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

function Navbar() {
    const { content } = useLanguage()

    const navItems = [
        { name: content.home, path: '/', icon: Home },
        { name: content.menu, path: '/menu', icon: Utensils },
        { name: content.bulkOrders, path: '/bulk-orders', icon: ClipboardList },
        { name: content.contact, path: '/contact', icon: Phone },
    ]

    return (
        <>
            {/* Desktop Header */}
            <header className="hidden md:block bg-white border-b border-border">
                <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    <NavLink to="/" className="flex flex-col">
                        <span className="text-2xl font-bold text-brand">
                            {content.brand}
                        </span>
                        <span className="text-xs text-muted">
                            {content.location}
                        </span>
                    </NavLink>

                    <div className="flex items-center gap-8">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive
                                        ? 'text-brand'
                                        : 'text-muted hover:text-brand'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}

                        <LanguageSwitcher />
                    </div>
                </nav>
            </header>

            {/* Mobile Header */}
            <header className="md:hidden bg-white border-b border-border">
                <div className="flex items-center justify-between px-4 py-3">

                    <NavLink to="/" className="flex flex-col">
                        <span className="text-xl font-bold text-brand">
                            {content.brand}
                        </span>
                        <span className="text-xs text-muted">
                            {content.location}
                        </span>
                    </NavLink>

                    <LanguageSwitcher />

                </div>
            </header>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border">
                <div className="grid grid-cols-4">
                    {navItems.map((item) => {
                        const Icon = item.icon

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium transition-colors ${isActive ? 'text-brand' : 'text-muted'
                                    }`
                                }
                            >
                                <Icon size={21} strokeWidth={2} />
                                <span>{item.name}</span>
                            </NavLink>
                        )
                    })}
                </div>
            </nav>
        </>
    )
}

export default Navbar
