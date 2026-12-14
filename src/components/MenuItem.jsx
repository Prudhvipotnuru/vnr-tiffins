import { useLanguage } from "../context/LanguageContext";

export function MenuItem({ item }) {
    const { language } = useLanguage();

    return (
        <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md">

            {item.imgURL ? (
                <img
                    src={item.imgURL}
                    alt={item.name[language]}
                    className="h-48 w-full object-cover sm:h-52"
                    loading="lazy"
                />
            ) : (
                <div className="flex h-48 items-center justify-center bg-[#F0F1EC] text-sm text-muted sm:h-52">
                    {language === 'te' ? 'ఫోటో త్వరలో' : 'Photo coming soon'}
                </div>
            )}

            <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                <h2 className="min-w-0 font-semibold leading-snug text-ink">
                    {item.name[language]}

                    {item.quantity !== null && (
                        <span className="ml-1 text-sm font-medium text-muted">
                            ({item.quantity})
                        </span>
                    )}
                </h2>

                <p className="shrink-0 rounded-lg bg-background px-3 py-2 text-base font-bold tabular-nums text-brand">
                    ₹{item.price}
                </p>
            </div>

        </article>
    );
}
