export function Presentation() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 gap-8">
      {/* Mobile Phone Frame */}
      <div className="flex flex-col items-center gap-3">
        <div className="w-full max-w-[430px] h-[85vh] rounded-[2.5rem] border-[8px] border-slate-800 bg-background overflow-hidden shadow-2xl">
          <iframe
            src="/?view=mobile"
            className="w-full h-full border-0"
            title="Mobile View"
          />
        </div>
        <p className="text-slate-400 text-sm font-medium">Mobile App</p>
      </div>

      {/* Desktop Frame */}
      <div className="flex flex-col items-center gap-3">
        <div className="w-[60vw] max-w-[900px] h-[85vh] rounded-xl border-[8px] border-slate-800 bg-background overflow-hidden shadow-2xl">
          <iframe
            src="/"
            className="w-full h-full border-0"
            title="Desktop View"
          />
        </div>
        <p className="text-slate-400 text-sm font-medium">Desktop Web</p>
      </div>
    </div>
  );
}
