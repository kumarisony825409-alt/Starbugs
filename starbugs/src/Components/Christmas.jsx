 function Christmas(){
    return(
        <section className="w-full flex flex-col md:flex-row mb-10">
            <div className="w-full md:w-1/2">
                <img className="w-full h-full object-cover" src="/tost.jpg" alt="" />
            </div>
            <div className="w-full md:w-1/2 bg-[#006241] text-white flex flex-col items-center justify-center text-center px-10 py-12">
                <h1 className="text-3xl md:text-4xl font-bold mb-10 max-w-xl">Our beloved holiday treats return</h1>
                <p  className="text-xl md:text-2xl leading-relaxed max-w-xl mb-12">The Sugar Plum Cheese Danish, Snowman Cookie and Cranberry Bliss Bar® are back to sweeten the season.</p>
                <a href="" className="bg-white text-[#006241] rounded-full px-7 py-3 font-bold text-lg hover:bg-gray-200 transition">Order now</a>
            </div>
        </section>
    )
 }

 export default Christmas;