import { useNavigate } from "react-router-dom";
export default function Navbar() {
    const navigate = useNavigate();
  return (
    <>
      <div className="container ml-10 py-5 px-3">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-3 p-4 rounded-xl">
            <div className="flex flex-col bg-orange-300  shadow-xl rounded-xl gap-2 p-4 sm:flex-row sm:items-center sm:gap-6">
              <img
                className="mx-auto block h-24 w-24 rounded-full sm:mx-0"
                src="/logo.webp"
                alt="logo"
              />
              <div className="space-y-2 text-center sm:text-left">
                <div>
                  <p className="text-lg font-semibold text-black">
                    TWEET MINGU
                  </p>
                  <p className="font-medium text-gray-500">
                    RUPESH DHARAVATH
                  </p>
                </div>
                <button className="rounded-lg border bg-black border-purple-200 px-4 py-2 shadow-xl text-white hover:bg-purple-600 hover:text-white" onClick={()=>navigate("/contact")}>
                  contact
                </button>
              </div>
            </div>
          </div>
      </div>
      </div>
    </>
  );
}