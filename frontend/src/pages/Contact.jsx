import Background from "../Layouts/Backgound";

export default function Contact() {
  return (
    <Background>
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-[500px] bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-xl border border-white/20">
          <div className="text-4xl font-bold flex justify-center">
            Contact Us
          </div>
          <div className="border-b-2 border-black my-4"></div>
          <div className="flex flex-col gap-4">
            <a
            href="https://github.com/rupeshdharavath"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-black text-white px-4 py-3 rounded-xl hover:scale-105 transition text-center"
            >
            GitHub
            </a>
            <a
            href="https://github.com/rupeshdharavath"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-orange-400 text-white px-4 py-3 rounded-xl hover:scale-105 transition text-center"
            >
            Instagram
            </a>
            <a
            href="https://github.com/rupeshdharavath"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gray-400 text-white px-4 py-3 rounded-xl hover:scale-105 transition text-center"
            >
            Gmail
            </a>
          </div>
        </div>
      </div>

    </Background>
  );
}