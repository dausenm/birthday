export default function GeneratingScreen() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-950 text-white">
      <div className="text-center">

        <h1 className="text-xl font-semibold mb-4">
          Generating Birthday Invoice...
        </h1>

        <div className="flex justify-center gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-150" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-300" />
        </div>

      </div>
    </div>
  );
}