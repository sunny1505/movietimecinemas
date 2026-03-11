export default function MovieCard() {

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center gap-10 p-10 flex-wrap">

      {/* CARD 1 */}

      <div className="w-80 border-2 border-blue-500 rounded-lg bg-white shadow-md">

        {/* Top Banner */}

        <div className="bg-blue-200 p-6 flex justify-center">

          <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-black p-5 rounded-xl shadow-md w-52 text-center">

            <h2 className="text-sm text-white font-bold">MYT CIN</h2>

            <p className="text-xs mt-1 text-white ">MOVIE VOUCHER</p>

          </div>

        </div>

        {/* Tag */}

        <div className="text-center mt-2">
          <span className="bg-red-500 text-white text-xs px-3 py-1 rounded">
            Get one movie voucher
          </span>
        </div>

        {/* Features */}

        <div className="p-5 space-y-3">

          <div className="bg-blue-100 p-3 text-black rounded text-sm">
            🎬 1x Valid a Day
          </div>

          <div className="bg-blue-100 p-3 text-black rounded text-sm">
            👨‍👩‍👧 4 kids allowed
          </div>

          <div className="bg-blue-100 p-3 text-black rounded text-sm">
            🎟 Online Only Movie Pass
          </div>

          <div className="bg-blue-100 text-black p-3 rounded text-sm">
            🤝 Joining Benefits
          </div>

        </div>

        {/* Price */}

        <div className="bg-blue-700 text-white text-center py-3 font-semibold">
          MONTHLY Charge ₹149
        </div>

        {/* Bottom */}

        <div className="p-4 text-center">

          <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-500 hover:text-white transition">
            Select Plan
          </button>

        </div>

      </div>

      {/* CARD 2 */}

      <div className="w-80 border-2 border-blue-500 rounded-lg bg-white shadow-md">

        <div className="bg-blue-200 p-6 flex justify-center">

          <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-5 rounded-xl shadow-md w-52 text-center">

            <h2 className="text-sm font-bold">MYT CIN</h2>

            <p className="text-xs mt-1">MOVIE VOUCHER</p>

          </div>

        </div>

        <div className="text-center mt-2">
          <span className="bg-red-500 text-white text-xs px-3 py-1 rounded">
            Get one movie voucher
          </span>
        </div>

        <div className="p-5 space-y-3">

          <div className="bg-blue-100 text-black p-3 rounded text-sm">
            🎬 1x Valid a Day
          </div>

          <div className="bg-blue-100 text-black p-3 rounded text-sm">
            👨‍👩‍👧 2 kids allowed
          </div>

          <div className="bg-blue-100 text-black  p-3 rounded text-sm">
            🎟 Online Only Movie Pass
          </div>

          <div className="bg-blue-100 text-black  p-3 rounded text-sm">
            🤝 Joining Benefits
          </div>

        </div>

        <div className="bg-blue-700 text-white text-center py-3 font-semibold">
          QUARTERLY Charge ₹299
        </div>

        <div className="p-4 text-center">

          <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-500 hover:text-white transition">
            Select Plan
          </button>

        </div>

      </div>

    </div>

  )

}
