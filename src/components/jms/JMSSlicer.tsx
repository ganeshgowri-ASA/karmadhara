"use client";

interface JMSSlicerProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export default function JMSSlicer({ label, options, selected, onChange }: JMSSlicerProps) {
  const allSelected = selected.length === 0;

  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const clearAll = () => onChange([]);

  return (
    <div className="bg-white border border-gray-200 rounded p-2">
      <div className="flex items-center justify-between mb-1.5">
        <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{label}</div>
        {!allSelected && (
          <button onClick={clearAll} className="text-xs text-blue-600 hover:underline">
            Clear
          </button>
        )}
      </div>
      <div className="space-y-0.5 max-h-40 overflow-y-auto">
        <label className="flex items-center gap-1.5 cursor-pointer group">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={clearAll}
            className="w-3 h-3 accent-[#C4A265]"
          />
          <span className="text-xs text-gray-700 group-hover:text-[#003399]">(All)</span>
        </label>
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-1.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => toggle(opt)}
              className="w-3 h-3 accent-[#C4A265]"
            />
            <span className="text-xs text-gray-700 group-hover:text-[#003399] truncate" title={opt}>
              {opt}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
