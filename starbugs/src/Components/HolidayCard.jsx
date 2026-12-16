
function HolidayCard() {
    return (
        <section className="w-full flex flex-col md:flex-row mb-10  bg-[#c0133c]">
            <div className="w-full md:w-1/2">
                <img src="/cards.jpg" alt="" />
            </div>

            <div className="w-full md:w-1/2 bg-[#c0133c] text-white 
                            flex flex-col items-center justify-center 
                            text-center px-5 sm:px-8 md:px-10 
                            py-10 sm:py-12 md:py-16">
                <h1 className="text-2xl md:text-4xl font-bold mb-5">The gift of merry moments</h1>
                <p className="text-xl md:text-xl leading-relaxed max-w-s mb-5 ">Handpick a Starbucks eGift Card and add a little extra happy to their holidays.</p>
                <a href="" className="bg-white text-[#006241] rounded-full 
                               px-5 py-2 font-bold text-base sm:text-lg
                               hover:bg-gray-200 transition"> Send an eGift</a>
            </div>
        </section>
    )
}

export default HolidayCard;
