

function Banner() {
  return (
    <div className="w-full bg-[#006241] py-5 px-4 flex flex-row items-center sm:flex-row justify-center gap-4">

      <h2 className="text-white sm:text-2xl md:text-2xl font-bold flex flex-col">
        It's a great day for coffee
      </h2>
       <a href=""  className="border-2 border-white text-white rounded-full px-4 py-2 text-sm sm:text-base font-bold hover:bg-white hover:text-[#006241]"> Start an order</a>
    </div>
  );
}

export default Banner;
