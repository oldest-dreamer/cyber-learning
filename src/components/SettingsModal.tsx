import React, { useState, useEffect } from 'react';
import {
  X,
  Settings,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  User
} from 'lucide-react';
import {
  STORAGE_KEYS,
  safeGet,
  downloadBackup,
  parseBackup,
  applyBackup,
  resetProgress,
  CyberForgeBackup
} from '../lib/backup';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  learnerName: string;
  onChangeLearnerName: (name: string) => void;
  onBackupExported: (isoDate: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  learnerName,
  onChangeLearnerName,
  onBackupExported
}) => {
  const [lastBackupIso, setLastBackupIso] = useState<string | null>(() =>
    safeGet(STORAGE_KEYS.LAST_BACKUP_AT)
  );
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [pendingBackup, setPendingBackup] = useState<CyberForgeBackup | null>(null);
  const [pendingFileName, setPendingFileName] = useState<string>('');
  const [resetConfirmText, setResetConfirmText] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    setLastBackupIso(safeGet(STORAGE_KEYS.LAST_BACKUP_AT));
    setImportErrors([]);
    setPendingBackup(null);
    setPendingFileName('');
    setResetConfirmText('');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatLastBackup = (iso: string | null): string => {
    if (!iso) return 'never';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'never';
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleExportClick = () => {
    const nowIso = downloadBackup();
    setLastBackupIso(nowIso);
    onBackupExported(nowIso);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImportErrors([]);
    setPendingBackup(null);
    setPendingFileName('');

    if (!file) return;
    setPendingFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = parseBackup(content);
      if (!result.ok || !result.backup) {
        setImportErrors(result.errors);
      } else {
        setPendingBackup(result.backup);
      }
    };
    reader.onerror = () => {
      setImportErrors(['Could not read the selected file. Please try again.']);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmImport = () => {
    if (!pendingBackup) return;
    applyBackup(pendingBackup);
    window.location.reload();
  };

  const handleResetProgress = () => {
    if (resetConfirmText !== 'RESET') return;
    resetProgress();
    window.location.reload();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 id="settings-modal-title" className="text-base font-bold text-slate-100">
                Settings &amp; Progress Backup
              </h2>
              <p className="text-xs text-slate-400">
                Manage your certificate name, export/import backups, or reset progress
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body (4 Sections) */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* SECTION 1: Learner Name */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
            <label
              htmlFor="settings-learner-name"
              className="text-xs font-semibold text-slate-200 flex items-center gap-1.5"
            >
              <User className="w-4 h-4 text-emerald-400" />
              Your name (shown on your certificate)
            </label>
            <input
              id="settings-learner-name"
              type="text"
              value={learnerName}
              onChange={(e) => onChangeLearnerName(e.target.value)}
              placeholder="Enter your name or handle..."
              className="w-full px-3.5 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-emerald-300 font-semibold focus:outline-none focus:border-emerald-400"
            />
          </section>

          {/* SECTION 2: Export Progress */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Export Progress Backup
                </h3>
                <p className="text-xs text-slate-400">
                  Last backup:{' '}
                  <span className="font-mono text-slate-200">
                    {formatLastBackup(lastBackupIso)}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleExportClick}
                className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Progress
              </button>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Downloads a JSON snapshot of your XP, completed lessons, scratchpad notes, flashcard mastery, quiz streaks, solved code snippets, project checklists, and exam scores.
            </p>
          </section>

          {/* SECTION 3: Import Progress */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Import Progress Backup
                </h3>
                <p className="text-xs text-slate-400">
                  Restore from a previously exported <code className="text-slate-300">.json</code> file
                </p>
              </div>

              <label className="px-4 py-2 text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Choose Backup File
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {importErrors.length > 0 && (
              <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/60 space-y-1.5 text-xs text-rose-200">
                <div className="font-bold flex items-center gap-1.5 text-rose-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Could not import backup{pendingFileName ? ` (${pendingFileName})` : ''}:
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {importErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {pendingBackup && (
              <div className="p-3.5 rounded-lg bg-amber-950/50 border border-amber-500/70 space-y-3 text-xs">
                <div className="flex items-start gap-2 text-amber-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-100">
                      Valid backup loaded ({Object.keys(pendingBackup.data).length} keys)
                    </div>
                    <p className="mt-1 text-amber-200 font-medium">
                      This will replace your current progress. Continue?
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPendingBackup(null);
                      setPendingFileName('');
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmImport}
                    className="px-3.5 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg cursor-pointer"
                  >
                    Continue &amp; Restore
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 4: Reset Progress */}
          <section className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/40 space-y-3">
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 font-mono flex items-center gap-1.5">
                <Trash2 className="w-3.5 h-3.5" />
                Reset Progress
              </h3>
              <p className="text-xs text-slate-300">
                Type <strong className="font-mono text-rose-300">RESET</strong> below to permanently clear all CyberForge Academy progress in this browser.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <input
                type="text"
                value={resetConfirmText}
                onChange={(e) => setResetConfirmText(e.target.value)}
                placeholder="Type RESET to confirm"
                aria-label="Type RESET to enable Reset Progress button"
                className="flex-1 px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-rose-500"
              />
              <button
                type="button"
                disabled={resetConfirmText !== 'RESET'}
                onClick={handleResetProgress}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors ${
                  resetConfirmText === 'RESET'
                    ? 'bg-rose-600 hover:bg-rose-500 text-white cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Reset Progress
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
