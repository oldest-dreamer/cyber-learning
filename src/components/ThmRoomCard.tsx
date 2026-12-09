import React, { useState } from 'react';
import { ExternalLink, Copy, Check, CheckCircle2, Compass } from 'lucide-react';
import { ThmRoomRef, ThmAccessType } from '../data/thmRooms';

interface ThmRoomCardProps {
  room: ThmRoomRef;
}

function renderAccessBadge(access: ThmAccessType = 'check') {
  if (access === 'free') {
    return (
      <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-500/60">
        Free
      </span>
    );
  }
  if (access === 'premium') {
    return (
      <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-amber-950/80 text-amber-300 border border-amber-500/60">
        Premium - needs a TryHackMe subscription
      </span>
    );
  }
  return (
    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-cyan-950/80 text-cyan-300 border border-cyan-500/50">
      Check the room page: free or premium?
    </span>
  );
}

export const ThmRoomCard: React.FC<ThmRoomCardProps> = ({ room }) => {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopyName = (nameToCopy: string) => {
    navigator.clipboard?.writeText(nameToCopy);
    setCopiedName(nameToCopy);
    window.setTimeout(() => {
      setCopiedName((curr) => (curr === nameToCopy ? null : curr));
    }, 1800);
  };

  return (
    <section className="border border-cyan-500/40 bg-slate-900/75 rounded-xl p-6 space-y-5 shadow-lg">
      {/* Header + Access Badge */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-emerald-400" />
            Recommended TryHackMe Room
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            {room.name}
          </h3>
        </div>

        <div className="shrink-0">{renderAccessBadge(room.access)}</div>
      </div>

      {/* Why this room */}
      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
        {room.why}
      </p>

      {/* Do this in the room bullets */}
      {room.tasksToDo.length > 0 && (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            Do this in the room:
          </div>
          <ul className="space-y-2">
            {room.tasksToDo.map((task, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-slate-200 flex items-start gap-2.5 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Also Try list if present */}
      {room.alsoTry && room.alsoTry.length > 0 && (
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/90 space-y-2.5">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
            Also try:
          </div>
          <div className="space-y-2">
            {room.alsoTry.map((extra, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-slate-100">
                    {extra.name}
                  </span>
                  {extra.access && renderAccessBadge(extra.access)}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyName(extra.name)}
                    className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedName === extra.name ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copy name</span>
                      </>
                    )}
                  </button>
                  {extra.slug && (
                    <a
                      href={`https://tryhackme.com/room/${extra.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/50 rounded-lg inline-flex items-center gap-1"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons + Note */}
      <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-slate-400 leading-relaxed">
          Room names can change. If you cannot find it, search the name on tryhackme.com.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleCopyName(room.name)}
            className="px-3.5 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedName === room.name ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied room name!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-cyan-400" />
                <span>Copy room name</span>
              </>
            )}
          </button>

          {room.slug && (
            <a
              href={`https://tryhackme.com/room/${room.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Open room</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
