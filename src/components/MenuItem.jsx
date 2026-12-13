import { useLanguage } from "../context/LanguageContext";

export function MenuItem({ item }) {
    const { language } = useLanguage();

    return (
        <article className="flex min-h-20 items-center justify-between gap-4 rounded-xl border border-border bg-white px-4 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md sm:px-5">

            <div className="min-w-0">
                <div>
                    <img src={item.imgURL} alt="Image Not available" 
                    className="w-50 h-50 rounded-xl mb-3"/>
                </div>
                <h2 className="font-semibold leading-snug text-ink">
                    {item.name[language]}

                    {item.quantity !== null && (
                        <span className="ml-1 text-sm font-medium text-muted">
                            ({item.quantity})
                        </span>
                    )}
                </h2>
            </div>

            <p className="shrink-0 rounded-lg bg-background px-3 py-2 text-base font-bold tabular-nums text-brand">
                ₹{item.price}
            </p>

        </article>
    );
}
