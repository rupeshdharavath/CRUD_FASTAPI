export default function Background({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-700 via-white to-green-500">
      {children}
    </div>
  );
}