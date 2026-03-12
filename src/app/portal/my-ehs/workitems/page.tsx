export default function WorkitemsPage() {
  return (
    <div className="p-4">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
          My Workitems
        </div>
        <div className="p-6 flex flex-col items-center justify-center text-center gap-3">
          <div className="text-4xl">📋</div>
          <p className="text-sm text-gray-600">
            Click the link below to launch the My Workitems application.
          </p>
          <a
            href="#"
            className="text-[#003399] text-sm font-medium hover:underline flex items-center gap-1"
          >
            ▶ Click here to launch application
          </a>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-gray-600 max-w-sm">
            This application provides access to your assigned EHS workitems, action items,
            and pending tasks in the EHS management system.
          </div>
        </div>
      </div>
    </div>
  );
}
