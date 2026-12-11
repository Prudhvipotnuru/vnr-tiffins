import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import vnrcounter from '../assets/vnr-food.jpg'

function Home() {
    return (
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20">

            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

                {/* Hero content */}
                <div className="flex flex-col items-start gap-6">

                    <div className="flex items-center gap-2 text-accent
                          text-sm font-semibold tracking-widest uppercase">
                        <MapPin size={16} />
                        Gajuwaka, Visakhapatnam
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl
                         font-bold tracking-tight text-brand
                         leading-[1.1]">
                        Good food.
                        <span className="block text-brand-light">
                            Everyday comfort.
                        </span>
                    </h1>

                    <p className="text-muted text-base md:text-lg
                        leading-relaxed max-w-md">
                        Your neighbourhood stop for South Indian tiffins.
                        Drop by, enjoy your favourites, or enquire about
                        bulk orders.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            to="/menu"
                            className="flex items-center gap-2 bg-brand
                         text-white px-6 py-3 rounded-lg
                         font-semibold hover:bg-brand-light
                         transition-colors"
                        >
                            Explore Menu
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/bulk-orders"
                            className="text-brand font-semibold
                         hover:text-accent transition-colors"
                        >
                            Bulk Orders →
                        </Link>
                    </div>

                </div>

                {/* Hero image */}
                <div className="relative">
                    <img
                        src={vnrcounter}
                        alt="Food served at VNR Tiffins"
                        className="w-full h-[380px] md:h-[520px]
                       object-cover object-center rounded-2xl"
                    />

                    <div className="absolute bottom-4 left-4
                          bg-white/95 backdrop-blur-sm
                          rounded-lg px-4 py-3 shadow-lg">
                        <p className="text-brand font-semibold">
                            VNR Tiffins
                        </p>
                        <p className="text-muted text-sm">
                            South Indian favourites
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Home
