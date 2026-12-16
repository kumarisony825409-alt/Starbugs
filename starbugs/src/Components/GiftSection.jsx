function GiftSection() {
    return (
        <section className="w-full flex flex-col md:flex-row my-10">
            <div className="w-full md:w-1/2 bg-[#F5F1EA] flex flex-col items-center justify-center text-center
           px-10 py-12">
                <h1 className="text-3xl md:text-4xl font-bold text-[#006241] mb-10">Holiday flavors are in town!</h1>
                <p className="text-4xl md:text-2xl leading-relaxed text-[#006241] max-x-xl mb-12">Treat yourself to classic flavors like peppermint, caramel brulée and sugar cookie, and savor the season of joy.</p>
                 <a href="" className=" border  border-[#006241] text-[#006241] rounded-full px-4 py-2 font-bold hover:bg-[#006241] hover:text-white transition"> See the holiday menu</a>
            </div>
            <div className="w-full md:w-1/2">
                <img className="w-full h-full object-cover" src="/Holiday cup.jpg" alt="" />
               
            </div>
        </section>
    );
}

export default GiftSection;