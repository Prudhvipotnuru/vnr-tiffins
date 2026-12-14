import { ClipboardList, MessageCircle, Phone, Clock, CheckCircle2, MessageCircleMore } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function BulkOrders() {
    const { language } = useLanguage();
    const isTelugu = language === "te";

    const phoneNumber = "919985721719";

    const message = isTelugu
        ? "నమస్కారం, నాకు VNR టిఫిన్స్‌లో బల్క్ ఆర్డర్ గురించి వివరాలు కావాలి."
        : "Hello, I would like to enquire about placing a bulk order with VNR Tiffins.";

    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <section className="min-h-screen bg-background">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">

                {/* Page heading */}
                <div className="mb-10 max-w-3xl">
                    <p className="mb-3 text-sm font-bold tracking-wider text-accent">
                        VNR TIFFINS
                    </p>

                    <h1 className="text-3xl font-bold leading-tight text-brand sm:text-4xl">
                        {isTelugu
                            ? "మీ వేడుకలకు మా టిఫిన్స్!"
                            : "Tiffins for Your Special Occasions"}
                    </h1>

                    <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                        {isTelugu
                            ? "కుటుంబ వేడుకలు, సమావేశాలు లేదా ఇతర ప్రత్యేక సందర్భాల కోసం ఎక్కువ మొత్తంలో టిఫిన్స్ కావాలా? మీకు కావాల్సిన వివరాలతో మమ్మల్ని సంప్రదించండి."
                            : "Planning a family function, gathering or special occasion? Get in touch with us for bulk tiffin orders. Tell us what you need, and we will discuss the details."}
                    </p>
                </div>

                {/* Main enquiry card */}
                <div className="overflow-hidden rounded-3xl bg-brand text-white">
                    <div className="grid items-center gap-8 p-7 sm:p-10 md:grid-cols-2 md:p-12">

                        <div>
                            <div className="mb-5 inline-flex rounded-xl bg-white/10 p-3 text-accent">
                                <ClipboardList size={28} />
                            </div>

                            <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
                                {isTelugu
                                    ? "మీ ఆర్డర్ వివరాలు మాకు తెలియజేయండి"
                                    : "Let's Discuss Your Order"}
                            </h2>

                            <p className="mt-4 leading-relaxed text-white/75">
                                {isTelugu
                                    ? "మీకు ఏ టిఫిన్స్ కావాలి, ఎంత పరిమాణంలో కావాలి, ఎప్పుడు కావాలి అనే వివరాలు మాకు తెలియజేయండి."
                                    : "Let us know which items you need, the quantities and when you need them. We will get back to you with the details."}
                            </p>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 font-bold text-brand transition-colors hover:bg-white"
                            >
                                <MessageCircleMore size={20} />
                                {isTelugu ? "ఇప్పుడే విచారించండి" : "Enquire Now"}
                            </a>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
                            <h3 className="text-lg font-bold">
                                {isTelugu ? "ఆర్డర్ ఇవ్వడానికి" : "How to Enquire"}
                            </h3>

                            <div className="mt-6 space-y-5">
                                {[
                                    {
                                        title: isTelugu ? "మీకు కావాల్సినవి" : "Choose your items",
                                        description: isTelugu ? "మా మెనూలోని టిఫిన్స్ వివరాలు తెలియజేయండి." : "Tell us which items from our menu you need."
                                    },
                                    {
                                        title: isTelugu ? "పరిమాణం తెలియజేయండి" : "Share the quantity",
                                        description: isTelugu ? "ప్రతి ఐటమ్ ఎంత కావాలో చెప్పండి." : "Mention the quantity required for each item."
                                    },
                                    {
                                        title: isTelugu ? "వివరాలు నిర్ధారించుకోండి" : "Confirm the details",
                                        description: isTelugu ? "ధర, లభ్యత మరియు ఇతర వివరాలను మాతో నిర్ధారించుకోండి." : "Confirm pricing, availability and other details with us."
                                    }
                                ].map((step, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-500 font-bold text-brand">
                                            {index + 1}
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">{step.title}</h4>
                                            <p className="mt-1 text-sm leading-relaxed text-white/65">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* Important information */}
                <div className="mt-10 grid gap-5 md:grid-cols-2">

                    <div className="rounded-2xl border border-border bg-white p-6 sm:p-7">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="rounded-xl bg-brand/10 p-3 text-brand">
                                <CheckCircle2 size={22} />
                            </div>

                            <h2 className="text-lg font-bold text-brand">
                                {isTelugu ? "ధరల వివరాలు" : "Pricing"}
                            </h2>
                        </div>

                        <p className="leading-relaxed text-muted">
                            {isTelugu
                                ? "మా మెనూలో ఉన్న ధరల ప్రకారమే బల్క్ ఆర్డర్లకు కూడా ధరలు ఉంటాయి. ఆర్డర్ ఇచ్చే ముందు వివరాలు నిర్ధారించుకోండి."
                                : "Bulk orders follow our regular menu pricing. Please confirm the order details and total price with us before placing your order."}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-white p-6 sm:p-7">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="rounded-xl bg-brand/10 p-3 text-brand">
                                <Clock size={22} />
                            </div>

                            <h2 className="text-lg font-bold text-brand">
                                {isTelugu ? "ముందుగానే సంప్రదించండి" : "Contact Us in Advance"}
                            </h2>
                        </div>

                        <p className="leading-relaxed text-muted">
                            {isTelugu
                                ? "మీకు కావాల్సిన తేదీ, సమయం మరియు పరిమాణం గురించి ముందుగానే మాతో మాట్లాడండి."
                                : "Please contact us in advance with your required date, time and quantities so we can discuss availability."}
                        </p>
                    </div>

                </div>

                {/* Bottom contact section */}
                <div className="mt-10 rounded-2xl border border-border bg-white p-6 text-center sm:p-8">
                    <h2 className="text-xl font-bold text-brand sm:text-2xl">
                        {isTelugu ? "మాతో మాట్లాడాలనుకుంటున్నారా?" : "Prefer to Talk to Us?"}
                    </h2>

                    <p className="mt-2 text-muted">
                        {isTelugu
                            ? "ఫోన్ ద్వారా కూడా మమ్మల్ని సంప్రదించవచ్చు."
                            : "You can also call us directly for bulk order enquiries."}
                    </p>

                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <a
                            href="tel:+919985721719"
                            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-light"
                        >
                            <Phone size={18} />
                            99857 21719
                        </a>

                        <a
                            href="tel:+919000823803"
                            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold text-brand transition-colors hover:bg-background"
                        >
                            <Phone size={18} />
                            90008 23803
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default BulkOrders;
