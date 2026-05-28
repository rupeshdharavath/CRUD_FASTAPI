export default function Quote() {
  return (
    <>
      <div className="container mx-auto">
        <div className="w-3/4 p-2 ml-auto">
          <input
            type="text"
            placeholder="Search for record"
            className="border border-white bg-white shadow-xl hover:scale-105 transition rounded-lg p-3 w-full"
          />
        </div>
        <div className="ml-auto mt-4 bg-white rounded-xl hover:scale-105 transition shadow-xl p-4">
          <p className="text-gray-700 h-40 flex items-center justify-center text-lg font-bold">
            “Discipline is choosing between what you want now and what you want most.”
          </p>
        </div>
      </div>
    </>
  );
}