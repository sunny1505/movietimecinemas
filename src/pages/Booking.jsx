import { useParams } from "react-router-dom";

export default function Booking() {
  const { id } = useParams();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Booking for Movie #{id}
      </h1>

      <p>Select seats + showtime UI yaha banega</p>
    </div>
  );
}
