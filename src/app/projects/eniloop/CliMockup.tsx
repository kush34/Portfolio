const model = "DeepSeek V4.1 Flash 1017";

export default function CliMockup() {
  return (
    <figure aria-label="Example Eniloop terminal session" className="mt-5 rounded-xl border border-[#38383d] bg-[#121214] p-3 font-mono text-xs leading-[1.45] text-[#e5e5e8] sm:p-5 sm:text-sm">
      <div className="flex min-h-[clamp(19rem,47vw,34rem)] flex-col">
        <div className="flex items-start gap-3 sm:gap-4">
          <svg aria-hidden="true" viewBox="190 330 644 364" className="w-[4.5rem] shrink-0 text-[#778497] sm:w-24">
            <defs>
              <pattern id="eniloop-cli-logo-dots" x="190" y="330" width="20" height="22" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="11" r="5.5" fill="currentColor" />
              </pattern>
            </defs>
            <path
              d="M512 512 372 372 232 512 372 652 512 512 652 372 792 512 652 652Z"
              fill="none"
              stroke="url(#eniloop-cli-logo-dots)"
              strokeWidth="72"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <p className="font-semibold">Eniloop v0.1.3</p>
            <p className="text-[#929ba8]">{model}</p>
            <p className="text-[#929ba8]">~</p>
          </div>
        </div>

        <p className="mt-4">Remote mode enabled. Sessions appear in /sessions.</p>

        <div className="mt-auto pt-8">
          <p className="border-y border-[#373a40] py-1.5 text-[#929ba8]">
            <span className="mr-2 text-[#e5e5e8]" aria-hidden="true">❯</span>
            <span><span className="bg-[#e5e5e8] text-[#121214]">A</span>sk Eniloop…</span>
            <span className="ml-2">(/help for commands)</span>
          </p>
          <p className="mt-2 text-[#929ba8]">Context: token usage unavailable</p>
          <ul className="flex flex-wrap items-center gap-x-2 text-[#77c6a3]">
            <li>● AUTO</li>
            <li><span aria-hidden="true">· </span>{model}</li>
            <li><span aria-hidden="true">· </span>New session</li>
            <li><span aria-hidden="true">· </span>Ready</li>
            <li><span aria-hidden="true">· </span>Shift+Tab to switch mode</li>
          </ul>
        </div>
      </div>
    </figure>
  );
}
