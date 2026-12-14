import { useLanguage } from "../context/LanguageContext";

function Contact(){
    const content=useLanguage();
    console.log(content);
    return (
        <section className="min-h-screen bg-background">
            <div className="rounded-xl min-w-7xl mx-auto m-20">
                <h4 className="text-black">{content.brand}</h4>
                <p>{content.location}</p>
            </div>
        </section>
    )
}

export default Contact;