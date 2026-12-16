function Hero() {
    return (
        <section className="w-full flex flex-col md:flex-row mt-10 bg-[#F5F1EA]">

            <div className="w-full md:w-1/2">
                <img
                    src="/cofee.jpg"
                    alt="Snowcap Marshmallow Drinks"
                    className="w-full h-[490px] object-cover py-5"
                />
            </div>

            <div className="w-full md:w-1/2 bg-[#F5F1EA] flex flex-col items-center justify-center text-center px-10 py-12">
                <h1 className="text-3xl md:text-4xl font-bold text-[#006241] mb-10">Try the Snowcap Marshmallow Collection</h1>
                <p className="text-xl md:text-2xl leading-relaxed text-[#006241] max-w-xl mb-12">Hot chocolate, mocha and matcha--all your favorite drinks to cozy up to,now blanketed in an irresistibly pillowy layrer of gooesy marshmallow cold foam and crispy cookie topping.</p>
                <a href="" className="border border-[#006241] text-[#006241] rounded-full px-6 py-3 font-bold hover:bg-[#006241] hover:text-white transition">Find your favorite</a>
            </div>

        </section>
    )
}

export default Hero