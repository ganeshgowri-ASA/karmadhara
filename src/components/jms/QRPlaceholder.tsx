export default function QRPlaceholder({ label = "Scan for mobile" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center opacity-30">
      <div className="w-14 h-14 border-2 border-gray-400 rounded p-1">
        {/* Simplified QR pattern using divs */}
        <div className="w-full h-full grid grid-cols-5 gap-px">
          {[1,1,1,1,1,1,0,0,0,1,1,0,1,0,1,1,0,0,0,1,1,1,1,1,1,
            0,0,0,0,0,0,1,0,1,0,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0].slice(0,25).map((v, i) => (
            <div key={i} className={`${v ? "bg-gray-600" : "bg-white"}`} />
          ))}
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}
