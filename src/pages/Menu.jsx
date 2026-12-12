import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { menuCategories } from "../data/menuCategories";
import { menuItems } from "../data/menu";
import { MenuItem } from "../components/MenuItem";
function Menu() {
    const [activeCategory, setActiveCategory] = useState('idli-vada');
    const { content, language } = useLanguage();
    function handleCats(e){
        setActiveCategory(e);
    }
    return (
        <div className="m-10">
            <div>
                <h1 className="text-2xl font-semibold text-brand-light md:text-4xl">{content.menuTitle}</h1>
            </div>
            <div className="space-x-2 mt-5">
                {menuCategories.map((menuCat) => (
                    <button key={menuCat.id}
                        className={
                            activeCategory === menuCat.id
                                ? 'bg-brand text-white p-2 rounded-2xl'
                                : 'bg-white text-muted border border-border p-2 rounded-full'
                        } 
                        onClick={(e)=>handleCats(menuCat.id)}>
                        {menuCat.label[language]}
                    </button>
                ))}
            </div>
            <div className="mt-5 ml-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {menuItems.filter((item)=>item.category===activeCategory)
                .map((item)=>(
                    <MenuItem key={item.id} item={item}/>
                ))}
            </div>
        </div>
    )
}

export default Menu;