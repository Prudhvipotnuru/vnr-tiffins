import { Clock, MapPin, Phone, Map } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
    const { content, language } = useLanguage();

    const isTelugu = language === "te";

    return (
        <section className="min-h-screen bg-background">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">

                {/* Page heading */}
                <div className="mb-10 max-w-2xl">
                    <p className="mb-3 text-sm font-bold tracking-wider text-accent">
                        VNR TIFFINS
                    </p>

                    <h1 className="text-3xl font-bold text-brand sm:text-4xl">
                        {isTelugu ? "మమ్మల్ని సంప్రదించండి" : "Get in Touch"}
                    </h1>

                    <p className="mt-3 leading-relaxed text-muted">
                        {isTelugu
                            ? "మా దగ్గరకు రావడానికి లేదా వివరాల కోసం మమ్మల్ని సంప్రదించండి."
                            : "Visit us or get in touch with us for any enquiries."}
                    </p>
                </div>

                {/* Information cards */}
                <div className="grid gap-5 md:grid-cols-2">

                    {/* Contact details */}
                    <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-brand/10 p-3 text-brand">
                                <Phone size={22} />
                            </div>

                            <h2 className="text-xl font-bold text-brand">
                                {isTelugu ? "ఫోన్ వివరాలు" : "Contact Numbers"}
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <a
                                href="tel:+919985721719"
                                className="block rounded-xl bg-background p-4 font-semibold text-ink transition-colors hover:text-brand"
                            >
                                +91 99857 21719
                            </a>

                            <a
                                href="tel:+919000823803"
                                className="block rounded-xl bg-background p-4 font-semibold text-ink transition-colors hover:text-brand"
                            >
                                +91 90008 23803
                            </a>
                        </div>

                        <div className="mt-7 border-t border-border pt-6">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-1 shrink-0 text-brand" size={21} />

                                <div>
                                    <h3 className="font-semibold text-ink">
                                        {isTelugu ? "మా చిరునామా" : "Our Location"}
                                    </h3>

                                    <p className="mt-1 text-muted">
                                        {content.location}
                                    </p>
                                </div>
                            </div>

                            <a
                                href="https://maps.app.goo.gl/h4XQXxBEVSLY7PX48"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-light"
                            >
                                <Map size={18} />
                                {isTelugu ? "గూగుల్ మ్యాప్‌లో చూడండి" : "View on Google Maps"}
                            </a>
                        </div>
                    </div>

                    {/* Opening hours */}
                    <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-brand/10 p-3 text-brand">
                                <Clock size={22} />
                            </div>

                            <h2 className="text-xl font-bold text-brand">
                                {isTelugu ? "పని వేళలు" : "Opening Hours"}
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <div className="rounded-xl bg-background p-5">
                                <p className="text-sm font-medium text-muted">
                                    {isTelugu ? "ఉదయం" : "Morning"}
                                </p>
                                <p className="mt-1 text-xl font-bold text-ink">
                                    6:00 AM – 11:00 AM
                                </p>
                            </div>

                            <div className="rounded-xl bg-background p-5">
                                <p className="text-sm font-medium text-muted">
                                    {isTelugu ? "సాయంత్రం" : "Evening"}
                                </p>
                                <p className="mt-1 text-xl font-bold text-ink">
                                    6:00 PM – 10:30 PM
                                </p>
                            </div>
                        </div>

                        <p className="mt-6 text-sm leading-relaxed text-muted">
                            {isTelugu
                                ? "పని వేళల్లో మమ్మల్ని సంప్రదించవచ్చు."
                                : "Feel free to contact us during business hours."}
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
