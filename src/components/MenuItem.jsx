import { useLanguage } from "../context/LanguageContext"

export function MenuItem({item}){
    const {language}=useLanguage();
    return (
        <div className="border-border border-2 rounded-xl w-40">
            {/* <img src={item.image} alt="" /> */}
            {item.name[language]} {(item.quantity)}
            ₹{item.price}
        </div>
    )
}