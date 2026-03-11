import { useState } from "react";

export default function LoginModal({ close }) {

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState(1);

  const sendOtp = () => {

    const otpCode = Math.floor(100000 + Math.random() * 900000);

    setGeneratedOtp(otpCode.toString());

    alert("Demo OTP: " + otpCode);

    setStep(2);
  };

  const verifyOtp = () => {

    if (otp === generatedOtp) {
      alert("Login Successful");
      close();
    } else {
      alert("Invalid OTP");
    }

  };

  return (

    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      <div className="bg-white p-6 w-96 rounded">

        {step === 1 && (
          <>
            <h2 className="text-xl font-bold mb-4">Login</h2>

            <input
  type="text"
  placeholder="Enter Mobile Number"
  className="border w-full p-2 mb-4 text-black placeholder-gray-500 focus:outline-none"
  value={mobile}
  onChange={(e) => setMobile(e.target.value)}
/>


            <button
              onClick={sendOtp}
              className="bg-red-500 text-white w-full p-2 rounded"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-xl font-bold mb-4">Verify OTP</h2>

            <input
              type="text"
              placeholder="Enter OTP"
              className="border w-full p-2 mb-4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              onClick={verifyOtp}
              className="bg-green-500 text-white w-full p-2 rounded"
            >
              Verify OTP
            </button>
          </>
        )}

        <button
          onClick={close}
          className="text-gray-500 text-sm mt-3"
        >
          Close
        </button>

      </div>

    </div>

  );
}
