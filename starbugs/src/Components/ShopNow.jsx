


import React from 'react'

const ShopNow = () => {
  return (
    <div>
      <section className="w-full flex flex-col md:flex-row mb-10 bg-[#006241]">
            <div className=" md:w-1/2">
                <img className="w-full h-[490px] object-cover py-4"src="girl.jpg" alt="" />
            </div>
            <div className="w-full md:w-1/2 bg-[#006241] text-white flex flex-col items-center justify-center text-center px-22 py-8">
                <h1 className="text-2xl md:text-3xl font-bold mb-10 max-w-xl"> Holiday gifting made easy  with Starbucks® Shop</h1>
                <p className="text-l md:text-xl leading-relaxed max-w-xl mb-12"> Discover a selection of coffee, drinkware and apparel—including the cutest Bearista™ merch— in our online retail store. Plus, exclusive offerings you won't find anywhere else.</p>
                <a href="" className="bg-[#006241] text-white   border border-white rounded-full px-7 py-3 font-bold text-lg hover:bg-green-900 transition"> Shop now</a>
            </div>
        </section>
    </div>
  )
}

export default ShopNow;
