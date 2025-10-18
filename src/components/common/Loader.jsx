export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="flex space-x-1 text-3xl font-bold text-indigo-600">
        {"PitchCraft".split("").map((char, i) => (
          <span
            key={i}
            className="animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </div>
      <p className="text-gray-500 mt-3">Loading...</p>
    </div>
  );
}
