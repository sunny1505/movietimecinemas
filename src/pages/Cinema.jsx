import { Link } from "react-router-dom";
export default function Cinema() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] py-16 px-6">
      {/* Page Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Cinema Membership Plans
      </h1>
      {/* Cards Container */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10">
        {/* Monthly Plan */}
        <div className="bg-white w-[320px] rounded-xl shadow-lg border overflow-hidden">

          {/* Top Banner */}
          <div className="bg-blue-500 text-white text-center py-6">
            <h2 className="text-lg font-bold">MOVIE CLUB</h2>
            <p className="text-sm">Subscription Voucher</p>
          </div>

          {/* Features */}
          <div className="p-6 space-y-4 text-gray-700">

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎬</span>
              <span>1x Visiting a Day</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>📅</span>
              <span>4x Using Allowed</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎟</span>
              <span>Online Only Movie Pass</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎁</span>
              <span>Joining Benefits</span>
            </div>

          </div>

          {/* Button */}
          <div className="p-6">
            <Link
              to="/payment"
              className="block text-center bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
            >
              MONTHLY CHARGE ₹149
            </Link>
          </div>

        </div>


        {/* Quarterly Plan */}
        <div className="bg-white w-[320px] rounded-xl shadow-lg border overflow-hidden">

          {/* Top Banner */}
          <div className="bg-blue-500 text-white text-center py-6">
            <h2 className="text-lg font-bold">MOVIE CLUB</h2>
            <p className="text-sm">Subscription Voucher</p>
          </div>

          {/* Features */}
          <div className="p-6 space-y-4 text-gray-700">

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎬</span>
              <span>1x Visiting a Day</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>📅</span>
              <span>12x Using Allowed</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎟</span>
              <span>Online Only Movie Pass</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-100 p-3 rounded">
              <span>🎁</span>
              <span>Joining Benefits</span>
            </div>

          </div>

          {/* Button */}
          <div className="p-6">
            <Link
              to="/payment"
              className="block text-center bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
            >
              QUARTERLY CHARGE ₹416
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
