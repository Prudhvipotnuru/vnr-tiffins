import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { menuCategories } from "../data/menuCategories";
import { menuItems } from "../data/menu";
import { MenuItem } from "../components/MenuItem";

function Menu() {
    const [activeCategory, setActiveCategory] = useState('all');
    const { content, language } = useLanguage();
    const [keyword,setKeyword] =useState('');

    const filteredItems = activeCategory === 'all' ? menuItems : menuItems.filter(
        (item) => item.category === activeCategory
    );

    return (
        <main className="min-h-screen bg-background">
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">

                <div className="mb-4">
                    <p className="mb-2 text-sm font-semibold tracking-wide text-accent">
                        VNR TIFFINS
                    </p>
                    <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl md:text-5xl">
                        {content.menuTitle}
                    </h1>
                    <div>
                        <input type="text" name="" id="" 
                        className="border-black border roundede-2xl"
                        value={keyword} onChange={(e)=>setKeyword(e.target.value)}/>
                    </div>
                </div>

                <div className="-mx-4 mb-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 no-scrollbar">
                    <div className="flex w-max min-w-full gap-2">
                        {menuCategories.map((menuCat) => {
                            const isActive = activeCategory === menuCat.id;
                            const count=menuCat.id==='all'?menuItems.length:menuItems.filter((item)=>item.category===menuCat.id).length;

                            return (
                                <button
                                    key={menuCat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(menuCat.id)}
                                    aria-pressed={isActive}
                                    className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${isActive
                                        ? 'bg-brand text-white shadow-sm'
                                        : 'border border-border bg-white text-muted hover:border-brand hover:text-brand'
                                        }`}
                                >
                                    {menuCat.label[language]} ({count})
                                </button>
                            );
                        })}
                    </div>
                </div>
                <div className="mb-5 ml-2 text-muted">
                    {filteredItems.length} {content.menuItemCount}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4">
                    {filteredItems
                    .filter((item)=>item.name[language].includes(keyword))
                    .map((item) => (
                        <MenuItem key={item.id} item={item} />
                    ))}
                </div>

            </section>
        </main>
    );
}

export default Menu;
