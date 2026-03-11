export default function Payment() {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        <div className="bg-[#1a1a1a] p-8 rounded-xl w-full max-w-md shadow-lg">
  
          <h1 className="text-2xl font-bold mb-6 text-center">
            Payment Page
          </h1>
  
          <div className="space-y-4">
  
            <input
              type="text"
              placeholder="Card Holder Name"
              className="w-full p-3 rounded bg-[#2a2a2a] border border-gray-700"
            />
  
            <input
              type="text"
              placeholder="Card Number"
              className="w-full p-3 rounded bg-[#2a2a2a] border border-gray-700"
            />
  
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="MM/YY"
                className="w-1/2 p-3 rounded bg-[#2a2a2a] border border-gray-700"
              />
  
              <input
                type="text"
                placeholder="CVV"
                className="w-1/2 p-3 rounded bg-[#2a2a2a] border border-gray-700"
              />
            </div>
  
            <button className="w-full bg-red-600 hover:bg-red-700 p-3 rounded font-bold">
              Pay Now
            </button>
  
          </div>
  
        </div>
      </div>
    );
  }
  