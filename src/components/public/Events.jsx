import events from "../../data/events";

export default function Events() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        🎶 Event Konser
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map(event => (
          <div
            key={event.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={event.image}
              alt={event.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-4 space-y-2">
              <h2 className="font-semibold text-lg">
                {event.title}
              </h2>
              <p className="text-sm text-gray-600">
                📍 {event.city}
              </p>
              <p className="text-sm text-gray-600">
                📅 {event.date}
              </p>
              <p className="font-bold text-purple-600">
                {event.price}
              </p>

              <button className="mt-3 w-full py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700">
                Beli Tiket
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
