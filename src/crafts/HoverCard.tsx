const HoverCard = () => {
  return (
    <div className="relative transform-3d perspective-distant">
      <div className="flex flex-col w-auto h-86 shadow-md transform-3d  text-center overflow-hidden  rounded-2xl p-2">
        <div className="flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-x-2">
            <div className="size-2 rounded-full bg-green-600 shrink-0" />
            <p className="text-[13px] font-medium text-neutral-700 tracking-tight">
              us-east-1-production
            </p>
          </div>
          <div className="flex items-center">
            <p className="text-[10px] font-bold text-neutral-600 tracking-tight">
              ID:12345
            </p>
          </div>
        </div>
        <div className="flex-1 border border-neutral-200/80 bg-neutral-50 rounded-lg p-5 shadow-sm">
          <div className="grid grid-cols-3 gap-y-8 gap-x-4">
            <div className="flex flex-col gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                Minimum
              </div>
              <div className="text-md font-bold text-neutral-700 flex ">
                16 ms
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                Minimum
              </div>
              <div className="text-md font-bold text-neutral-700 flex ">
                82 ms
              </div>
            </div>
            <div className="flex flex-col justify-between gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                Impacted Branch
              </div>
              <div className="text-[11px] border rounded-full text-center flex justify-center items-center font-medium text-blue-600 p-0.5 border-blue-500/40 ">
                main-branch
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                Median
              </div>
              <div className="text-md font-bold text-neutral-700 flex ">
                29 ms
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                Average
              </div>
              <div className="text-md font-bold text-neutral-700 flex ">
                137 ms
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
                New Issues
              </div>
              <div className="text-md font-bold text-neutral-700 flex ">
                234
              </div>
            </div>
          </div>
          <div className="mt-6 text-left">
            <div className="text-sm text-neutral-400 font-medium text-[13px] flex">
              Error Memory Tracking
            </div>
            <div className="flex w-full mt-3">
              <div className="w-[65%] relative flex flex-col">
                <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-blue-600" />
                <span className="text-xs font-semibold text-neutral-700 pl-2 mb-1.5">
                  65% used
                </span>
                <div
                  className="h-7 w-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #3b82f6 0px, #3b82f6 1.5px, transparent 1.5px, transparent 4px), linear-gradient(to top, rgba(37, 99, 235, 0.25), rgba(147, 197, 253, 0.2))",
                  }}
                />
              </div>

              {/* 35% Free */}
              <div className="w-[35%] relative flex flex-col">
                {/* Gray vertical divider line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-neutral-300" />
                <span className="text-xs font-semibold text-neutral-700 pl-2 mb-1.5">
                  35% free
                </span>
                <div
                  className="h-7 w-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #e5e7eb 0px, #e5e7eb 1.5px, transparent 1.5px, transparent 4px), linear-gradient(to top, rgba(243, 244, 246, 0.5), rgba(249, 250, 251, 0.2))",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoverCard;
