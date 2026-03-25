import { useEffect } from "react";

export default function InvoiceScreen({ choices, onSubmit }) {
  const { breakfast, midday, afternoon, dinner } = choices;

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-950 text-white px-6">
      
      <div className="w-full max-w-md bg-neutral-900 rounded-3xl p-6 shadow-2xl">

        <h1 className="text-2xl font-semibold text-center mb-6">
          Birthday Invoice 🧾
        </h1>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-400">Breakfast</span>
            <span>{breakfast}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-neutral-400">Midday</span>
            <span>{midday}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-neutral-400">Afternoon</span>
            <span>{afternoon}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-neutral-400">Dinner</span>
            <span>{dinner}</span>
          </div>
        </div>

        <div className="border-t border-neutral-700 my-6" />

        <div className="flex justify-between text-lg font-semibold">
          <span>Total Due</span>
          <span>1 kiss 💋</span>
        </div>

        <button
        onClick={onSubmit}
        className="mt-6 w-full py-3 rounded-2xl bg-white text-black font-medium hover:opacity-90 transition active:scale-[0.98]"
        >
            Submit Invoice
        </button>

      </div>
    </div>
  );
}