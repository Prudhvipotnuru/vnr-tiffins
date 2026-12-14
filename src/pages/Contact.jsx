import { Clock, Map, MapPin, Phone} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
    const { content,language } = useLanguage();

    return (
        <main className="min-h-screen bg-background">
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <h1 className="text-3xl font-bold text-brand">
                        {content.brand}
                    </h1>

                    <p className="mt-2 text-muted flex gap-2">
                        <MapPin></MapPin>
                        <p>{content.location}</p>
                    </p>

                    <div className="flex gap-5 mt-6 items-center text-brand">
                        <Phone size={21} className="text-brand-light" />
                        <div className="flex flex-col font-semibold">
                            <a href="tel:+919985721719">+919985721719</a>
                            <a href="tel:+919000823803">+919000823803</a>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-5 items-center text-brand">
                        <Clock size={21} className="text-brand-light"/>
                        <div className="font-semibold">
                            <p>Morning: 6:00 AM -- 11:00 AM</p>
                            <p>Evening: 6:00 PM -- 10:30 PM</p>
                        </div>
                    </div>

                    <div className="flex gap-5 mt-5">
                        <Map size={21} className="text-brand-light"/>
                        <a href="https://maps.app.goo.gl/h4XQXxBEVSLY7PX48?utm_source=chatgpt.com">{language==='te'?'గూగుల్ మాప్స్ లో చూడండి ↗':'View on Google Maps ↗'}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Contact;
