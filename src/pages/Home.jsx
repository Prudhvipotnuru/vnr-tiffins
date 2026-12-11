function Home(){
    return (
        <div className="p-10">
            <div className="text-accent text-sm font-light">
                Authentic Experience with Affordable Pricing
            </div>
            <div className="uppercase text-7xl font-semibold text-brand-light py-5 md:text-9xl md:py-10">
                vnr tiffins
            </div>
            <div className="flex flex-col gap-6 w-40 text-center md:flex-row md:w-full">
                <a className="bg-accent p-3 rounded-2xl text-lg text-brand font-bold 
                hover:bg-amber-400 transition-colors duration-300 cursor-pointer">
                    Explore Menu
                </a>
                <a className="bg-accent p-3 rounded-2xl text-lg text-brand font-bold
                hover:bg-transparent transition-colors duration-300 cursor-pointer">
                    Bulk Orders
                </a>
            </div>
        </div>
    )
}

export default Home;