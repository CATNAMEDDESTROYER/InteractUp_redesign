import {Check, RotateCcw, Trash2} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  DEMO_DEMERIT_TIERS,
  createInitialDemoState,
  type DemoState,
} from '../data/demoData';
import type {AppRoute} from '../hooks/useHashRoute';
import {loadStoredJson, removeStoredKey, saveStoredJson} from '../utils/storage';

const DEMO_STORAGE_KEY = 'interactup:demo-portal-state';

function readInitialDemoState(): DemoState {
  const saved = loadStoredJson<Partial<DemoState>>(DEMO_STORAGE_KEY);
  const fallback = createInitialDemoState();
  if (!saved || !Array.isArray(saved.members) || !Array.isArray(saved.tasks)) {
    return fallback;
  }
  return {
    activeMemberId:
      typeof saved.activeMemberId === 'string'
        ? saved.activeMemberId
        : fallback.activeMemberId,
    members: saved.members,
    tasks: saved.tasks,
    peerRatings: Array.isArray(saved.peerRatings)
      ? saved.peerRatings
      : fallback.peerRatings,
    recognitionLogs: Array.isArray(saved.recognitionLogs)
      ? saved.recognitionLogs
      : fallback.recognitionLogs,
    warnings: Array.isArray(saved.warnings)
      ? saved.warnings
      : fallback.warnings,
    careerVault: Array.isArray(saved.careerVault)
      ? saved.careerVault
      : fallback.careerVault,
    offerRequests: Array.isArray(saved.offerRequests)
      ? saved.offerRequests
      : fallback.offerRequests,
  };
}

interface DemoPortalPageProps {
  mode: 'member' | 'admin';
  onNavigate: (route: AppRoute) => void;
}

export function DemoPortalPage({mode, onNavigate}: DemoPortalPageProps) {
  const [state, setState] = useState<DemoState>(readInitialDemoState);
  const [notice, setNotice] = useState('');

  // Member form states
  const [ratingTargetId, setRatingTargetId] = useState('demo-2');
  const [ratingScore, setRatingScore] = useState(5);
  const [ratingNote, setRatingNote] = useState('');

  const [vaultTitle, setVaultTitle] = useState('');
  const [vaultNote, setVaultNote] = useState('');

  const [offerRole, setOfferRole] = useState('');
  const [offerNote, setOfferNote] = useState('');

  // Admin form states
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberCircle, setNewMemberCircle] = useState('Connect Circle');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPoints, setNewTaskPoints] = useState(20);

  const [recMemberId, setRecMemberId] = useState('demo-1');
  const [recReason, setRecReason] = useState('');

  const [warnMemberId, setWarnMemberId] = useState('demo-2');
  const [warnReason, setWarnReason] = useState('');

  useEffect(() => {
    saveStoredJson(DEMO_STORAGE_KEY, state);
  }, [state]);

  const memberNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const m of state.members) {
      map.set(m.id, m.name);
    }
    return map;
  }, [state.members]);

  const activeMember =
    state.members.find((m) => m.id === state.activeMemberId) ??
    state.members[0];

  const sortedLeaderboard = useMemo(
    () => [...state.members].sort((a, b) => b.points - a.points),
    [state.members],
  );

  const handleResetDemo = () => {
    removeStoredKey(DEMO_STORAGE_KEY);
    setState(createInitialDemoState());
    setNotice('Demo sample data reset.');
  };

  const handleToggleTask = (taskId: string) => {
    if (!activeMember) {
      return;
    }
    setState((prev) => {
      const task = prev.tasks.find((t) => t.id === taskId);
      if (!task) {
        return prev;
      }
      const alreadyDone = task.completedByMemberIds.includes(activeMember.id);
      const updatedTasks = prev.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              completedByMemberIds: alreadyDone
                ? t.completedByMemberIds.filter((id) => id !== activeMember.id)
                : [...t.completedByMemberIds, activeMember.id],
            }
          : t,
      );
      const delta = alreadyDone ? -task.points : task.points;
      const updatedMembers = prev.members.map((m) =>
        m.id === activeMember.id
          ? {...m, points: Math.max(0, m.points + delta)}
          : m,
      );
      return {...prev, tasks: updatedTasks, members: updatedMembers};
    });
  };

  const handleSubmitRating = (event: React.FormEvent) => {
    event.preventDefault();
    if (!ratingNote.trim()) {
      setNotice('Add a short peer rating note.');
      return;
    }
    setState((prev) => ({
      ...prev,
      peerRatings: [
        {
          id: `rate-${Date.now()}`,
          fromName: activeMember?.name ?? 'Sample Member',
          toMemberId: ratingTargetId,
          score: ratingScore,
          note: ratingNote.trim(),
          createdAt: 'Just now (demo)',
        },
        ...prev.peerRatings,
      ],
    }));
    setRatingNote('');
    setNotice('Sample peer rating saved locally.');
  };

  const handleAddVaultItem = (event: React.FormEvent) => {
    event.preventDefault();
    if (!vaultTitle.trim()) {
      setNotice('Add a title for the career vault note.');
      return;
    }
    setState((prev) => ({
      ...prev,
      careerVault: [
        {
          id: `vault-${Date.now()}`,
          title: vaultTitle.trim(),
          category: 'Sample note',
          linkOrNote: vaultNote.trim() || 'Added in demo browser session.',
        },
        ...prev.careerVault,
      ],
    }));
    setVaultTitle('');
    setVaultNote('');
    setNotice('Added to sample career vault.');
  };

  const handleRequestOffer = (event: React.FormEvent) => {
    event.preventDefault();
    if (!offerRole.trim() || !activeMember) {
      setNotice('Enter a sample role title.');
      return;
    }
    setState((prev) => ({
      ...prev,
      offerRequests: [
        {
          id: `offer-${Date.now()}`,
          memberId: activeMember.id,
          roleTitle: offerRole.trim(),
          note: offerNote.trim() || 'Demo request only.',
          status: 'Pending',
          date: 'Just now (demo)',
        },
        ...prev.offerRequests,
      ],
    }));
    setOfferRole('');
    setOfferNote('');
    setNotice('Sample offer letter request submitted.');
  };

  // Admin handlers
  const handleAddMember = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newMemberName.trim()) {
      setNotice('Enter a fictional sample member name.');
      return;
    }
    setState((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        {
          id: `demo-${Date.now()}`,
          name: newMemberName.trim(),
          circle: newMemberCircle,
          points: 0,
          demerits: 0,
          active: true,
        },
      ],
    }));
    setNewMemberName('');
    setNotice('Sample member added.');
  };

  const handleCreateTask = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTaskTitle.trim()) {
      setNotice('Enter a task title.');
      return;
    }
    setState((prev) => ({
      ...prev,
      tasks: [
        {
          id: `task-${Date.now()}`,
          title: newTaskTitle.trim(),
          circle: 'All circles',
          points: Math.max(5, Number(newTaskPoints) || 10),
          completedByMemberIds: [],
        },
        ...prev.tasks,
      ],
    }));
    setNewTaskTitle('');
    setNotice('Sample task added.');
  };

  const handleAddRecognition = (event: React.FormEvent) => {
    event.preventDefault();
    if (!recReason.trim()) {
      setNotice('Enter a recognition reason.');
      return;
    }
    setState((prev) => ({
      ...prev,
      recognitionLogs: [
        {
          id: `rec-${Date.now()}`,
          memberId: recMemberId,
          reason: recReason.trim(),
          issuedBy: 'Sample Admin',
          date: 'Just now (demo)',
        },
        ...prev.recognitionLogs,
      ],
    }));
    setRecReason('');
    setNotice('Recognition entry added.');
  };

  const handleIssueWarning = (event: React.FormEvent) => {
    event.preventDefault();
    if (!warnReason.trim()) {
      setNotice('Enter a warning reason.');
      return;
    }
    setState((prev) => {
      const updatedMembers = prev.members.map((m) =>
        m.id === warnMemberId ? {...m, demerits: m.demerits + 1} : m,
      );
      const target = updatedMembers.find((m) => m.id === warnMemberId);
      const demerits = target?.demerits ?? 1;
      const tier =
        demerits >= 32
          ? DEMO_DEMERIT_TIERS[3].tier
          : demerits >= 16
            ? DEMO_DEMERIT_TIERS[2].tier
            : demerits >= 11
              ? DEMO_DEMERIT_TIERS[1].tier
              : DEMO_DEMERIT_TIERS[0].tier;
      return {
        ...prev,
        members: updatedMembers,
        warnings: [
          {
            id: `warn-${Date.now()}`,
            memberId: warnMemberId,
            tier,
            reason: warnReason.trim(),
            resolved: false,
            date: 'Just now (demo)',
          },
          ...prev.warnings,
        ],
      };
    });
    setWarnReason('');
    setNotice('Sample warning logged.');
  };

  const handleUpdateOfferStatus = (
    offerId: string,
    status: 'Pending' | 'Approved' | 'Declined',
  ) => {
    setState((prev) => ({
      ...prev,
      offerRequests: prev.offerRequests.map((req) =>
        req.id === offerId ? {...req, status} : req,
      ),
    }));
  };

  return (
    <main className="mx-auto w-full max-w-6xl space-y-10 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white">
      {/* Prominent DEMO banner */}
      <div
        role="note"
        className="rounded-2xl border border-[#FFB000] bg-[#FFB000]/15 p-5 text-[#23155B] dark:bg-[#2E1D74]/80 dark:text-white"
      >
        <p className="font-display text-lg font-bold">
          DEMO ONLY — Fictional sample members
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
          Every name, point, rating, warning, and request here is made-up sample
          data stored only in your browser. There is no real login, password,
          Firebase connection, or member database.
        </p>
      </div>

      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            {mode === 'member' ? 'Member Demo Area' : 'Admin Demo Area'}
          </p>
          <h1 className="font-display mt-1 text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.08] tracking-tight">
            {mode === 'member' ? 'Member workspace (demo)' : 'Admin management (demo)'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex rounded-full border border-[#23155B]/20 p-1 dark:border-white/20"
            role="group"
            aria-label="Switch demo view"
          >
            <button
              type="button"
              aria-pressed={mode === 'member'}
              onClick={() => onNavigate('/demo/member')}
              className={`min-h-[44px] cursor-pointer rounded-full px-5 text-sm font-bold transition-colors duration-150 ${
                mode === 'member'
                  ? 'bg-[#FFB000] text-[#23155B]'
                  : 'text-[#3B2E70] dark:text-[#E8E2FA]'
              }`}
            >
              Member view
            </button>
            <button
              type="button"
              aria-pressed={mode === 'admin'}
              onClick={() => onNavigate('/demo/admin')}
              className={`min-h-[44px] cursor-pointer rounded-full px-5 text-sm font-bold transition-colors duration-150 ${
                mode === 'admin'
                  ? 'bg-[#FFB000] text-[#23155B]'
                  : 'text-[#3B2E70] dark:text-[#E8E2FA]'
              }`}
            >
              Admin view
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-3 text-sm text-[#3B2E70] underline underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:hover:text-white"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reset demo</span>
          </button>
        </div>
      </header>

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
        >
          {notice}
        </p>
      )}

      {mode === 'member' && activeMember && (
        <div className="space-y-10">
          {/* Active sample member selector */}
          <div className="hover-box flex flex-wrap items-center gap-3 rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]">
            <label
              htmlFor="demo-active-member"
              className="text-sm font-bold"
            >
              Previewing as (sample):
            </label>
            <select
              id="demo-active-member"
              value={activeMember.id}
              onChange={(e) =>
                setState((prev) => ({...prev, activeMemberId: e.target.value}))
              }
              className="min-h-[44px] rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-base text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
            >
              {state.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.circle})
                </option>
              ))}
            </select>
            <span className="text-sm text-[#4B3D80] dark:text-[#D8D1F2] tabular-nums">
              {activeMember.points} demo pts · {activeMember.demerits} sample
              demerits
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Leaderboard */}
            <section className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Leaderboard (sample)
              </h2>
              <ol className="mt-4 divide-y divide-[#23155B]/12 dark:divide-white/12">
                {sortedLeaderboard.map((member, index) => (
                  <li
                    key={member.id}
                    className="flex items-center justify-between gap-3 py-3 text-[15px]"
                  >
                    <div className="min-w-0">
                      <span className="mr-2 font-bold text-[#7D5600] tabular-nums dark:text-[#FFB000]">
                        {index + 1}.
                      </span>
                      <span className="font-bold">{member.name}</span>
                      <span className="block text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                        {member.circle}
                        {!member.active ? ' · Paused' : ''}
                      </span>
                    </div>
                    <span className="shrink-0 font-bold tabular-nums">
                      {member.points} pts
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Tasks */}
            <section className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">Tasks (sample)</h2>
              <ul className="mt-4 space-y-3">
                {state.tasks.map((task) => {
                  const done = task.completedByMemberIds.includes(
                    activeMember.id,
                  );
                  return (
                    <li
                      key={task.id}
                      className="flex flex-col gap-3 rounded-xl border border-[#23155B]/12 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/12"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold break-words">
                          {task.title}
                        </p>
                        <p className="text-xs text-[#4B3D80] tabular-nums dark:text-[#D8D1F2]">
                          {task.circle} · {task.points} demo pts
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleTask(task.id)}
                        aria-pressed={done}
                        className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-sm font-bold transition-colors duration-150 ${
                          done
                            ? 'bg-[#FFB000] text-[#23155B]'
                            : 'border border-[#23155B]/25 text-[#23155B] hover:border-[#FFB000] dark:border-white/25 dark:text-white'
                        }`}
                      >
                        {done && <Check className="h-4 w-4" aria-hidden="true" />}
                        <span>{done ? 'Done' : 'Mark done'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Peer Ratings */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Peer ratings (sample)
              </h2>
              <form onSubmit={handleSubmitRating} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="peer-target"
                      className="block text-sm font-bold"
                    >
                      Rate sample member
                    </label>
                    <select
                      id="peer-target"
                      value={ratingTargetId}
                      onChange={(e) => setRatingTargetId(e.target.value)}
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                    >
                      {state.members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="peer-score"
                      className="block text-sm font-bold"
                    >
                      Score (1–5)
                    </label>
                    <select
                      id="peer-score"
                      value={ratingScore}
                      onChange={(e) => setRatingScore(Number(e.target.value))}
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} / 5
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="peer-note" className="block text-sm font-bold">
                    Short note
                  </label>
                  <input
                    id="peer-note"
                    type="text"
                    maxLength={240}
                    value={ratingNote}
                    onChange={(e) => setRatingNote(e.target.value)}
                    placeholder="Sample peer feedback"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Save sample rating
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.peerRatings.map((r) => (
                  <li key={r.id} className="py-2.5 text-sm">
                    <p className="font-bold">
                      {r.fromName} &rarr;{' '}
                      {memberNameById.get(r.toMemberId) ?? 'Sample Member'} ·{' '}
                      {r.score}/5
                    </p>
                    <p className="text-[#3B2E70] dark:text-[#E8E2FA]">{r.note}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Recognition Logs */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Recognition logs (sample)
              </h2>
              <ul className="divide-y divide-[#23155B]/12 dark:divide-white/12">
                {state.recognitionLogs.map((log) => (
                  <li key={log.id} className="py-3 text-sm">
                    <p className="font-bold">
                      {memberNameById.get(log.memberId) ?? 'Sample Member'}
                    </p>
                    <p className="mt-0.5 text-[#3B2E70] dark:text-[#E8E2FA]">
                      {log.reason}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                      {log.issuedBy} · {log.date}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Demerit policy & Warnings */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Demerit policy &amp; tiers (sample)
              </h2>
              <ul className="divide-y divide-[#23155B]/12 dark:divide-white/12">
                {DEMO_DEMERIT_TIERS.map((tier) => (
                  <li key={tier.tier} className="py-3 text-sm">
                    <p className="font-bold">
                      {tier.tier} · {tier.range}
                    </p>
                    <p className="mt-0.5 text-[#3B2E70] dark:text-[#E8E2FA]">
                      {tier.action}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Warnings (sample)
              </h2>
              {state.warnings.length === 0 ? (
                <p className="text-sm text-[#4B3D80] dark:text-[#D8D1F2]">
                  No sample warnings recorded.
                </p>
              ) : (
                <ul className="divide-y divide-[#23155B]/12 dark:divide-white/12">
                  {state.warnings.map((w) => (
                    <li key={w.id} className="py-3 text-sm">
                      <p className="font-bold">
                        {memberNameById.get(w.memberId) ?? 'Sample Member'} ·{' '}
                        {w.resolved ? 'Resolved' : 'Open'}
                      </p>
                      <p className="text-xs text-[#7D5600] dark:text-[#FFB000]">
                        {w.tier}
                      </p>
                      <p className="mt-0.5 text-[#3B2E70] dark:text-[#E8E2FA]">
                        {w.reason}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Career Vault & Offer Letter Requests */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Career vault (sample)
              </h2>
              <form onSubmit={handleAddVaultItem} className="space-y-3">
                <div>
                  <label
                    htmlFor="vault-title"
                    className="block text-sm font-bold"
                  >
                    Note or resource title
                  </label>
                  <input
                    id="vault-title"
                    type="text"
                    maxLength={100}
                    value={vaultTitle}
                    onChange={(e) => setVaultTitle(e.target.value)}
                    placeholder="e.g. Portfolio notes"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vault-note"
                    className="block text-sm font-bold"
                  >
                    Details (optional)
                  </label>
                  <input
                    id="vault-note"
                    type="text"
                    maxLength={240}
                    value={vaultNote}
                    onChange={(e) => setVaultNote(e.target.value)}
                    placeholder="Short reminder or note"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Save to vault
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.careerVault.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-bold break-words">{item.title}</p>
                      <p className="text-[#3B2E70] break-words dark:text-[#E8E2FA]">
                        {item.linkOrNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          careerVault: prev.careerVault.filter(
                            (v) => v.id !== item.id,
                          ),
                        }))
                      }
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3B2E70] hover:bg-[#23155B]/10 dark:text-[#E8E2FA] dark:hover:bg-white/10"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Offer letter requests (sample)
              </h2>
              <form onSubmit={handleRequestOffer} className="space-y-3">
                <div>
                  <label
                    htmlFor="offer-role"
                    className="block text-sm font-bold"
                  >
                    Sample role title
                  </label>
                  <input
                    id="offer-role"
                    type="text"
                    maxLength={100}
                    value={offerRole}
                    onChange={(e) => setOfferRole(e.target.value)}
                    placeholder="e.g. Campus Lead (sample)"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="offer-note"
                    className="block text-sm font-bold"
                  >
                    Notes (optional)
                  </label>
                  <input
                    id="offer-note"
                    type="text"
                    maxLength={240}
                    value={offerNote}
                    onChange={(e) => setOfferNote(e.target.value)}
                    placeholder="Demo request note"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Submit sample request
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.offerRequests.map((req) => (
                  <li key={req.id} className="py-3 text-sm">
                    <p className="font-bold">
                      {req.roleTitle} · {req.status}
                    </p>
                    <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                      {memberNameById.get(req.memberId) ?? 'Sample Member'} ·{' '}
                      {req.date}
                    </p>
                    <p className="mt-0.5 text-[#3B2E70] dark:text-[#E8E2FA]">
                      {req.note}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}

      {mode === 'admin' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Manage Sample Members */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Manage sample members
              </h2>
              <form onSubmit={handleAddMember} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="admin-member-name"
                      className="block text-sm font-bold"
                    >
                      Name (fictional)
                    </label>
                    <input
                      id="admin-member-name"
                      type="text"
                      maxLength={80}
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      placeholder="e.g. Sample Member F"
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-member-circle"
                      className="block text-sm font-bold"
                    >
                      Circle
                    </label>
                    <input
                      id="admin-member-circle"
                      type="text"
                      maxLength={80}
                      value={newMemberCircle}
                      onChange={(e) => setNewMemberCircle(e.target.value)}
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Add sample member
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.members.map((m) => (
                  <li
                    key={m.id}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-bold">{m.name}</p>
                      <p className="text-xs text-[#4B3D80] tabular-nums dark:text-[#D8D1F2]">
                        {m.circle} · {m.points} pts · {m.demerits} demerits
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          members: prev.members.map((item) =>
                            item.id === m.id
                              ? {...item, active: !item.active}
                              : item,
                          ),
                        }))
                      }
                      className="min-h-[44px] shrink-0 cursor-pointer rounded-full border border-[#23155B]/25 px-4 text-xs font-bold hover:border-[#FFB000] dark:border-white/25"
                    >
                      {m.active ? 'Active' : 'Paused'}
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            {/* Manage Tasks */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">Manage tasks</h2>
              <form onSubmit={handleCreateTask} className="space-y-3">
                <div>
                  <label
                    htmlFor="admin-task-title"
                    className="block text-sm font-bold"
                  >
                    Task title
                  </label>
                  <input
                    id="admin-task-title"
                    type="text"
                    maxLength={120}
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Sample task description"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-task-points"
                    className="block text-sm font-bold"
                  >
                    Sample points
                  </label>
                  <input
                    id="admin-task-points"
                    type="number"
                    min={5}
                    max={200}
                    value={newTaskPoints}
                    onChange={(e) => setNewTaskPoints(Number(e.target.value))}
                    className="mt-1 min-h-[44px] w-28 rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] tabular-nums dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Create task
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.tasks.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span className="min-w-0 font-bold break-words">
                      {t.title}
                    </span>
                    <span className="shrink-0 tabular-nums">{t.points} pts</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Recognition Management */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Add recognition log
              </h2>
              <form onSubmit={handleAddRecognition} className="space-y-3">
                <div>
                  <label
                    htmlFor="admin-rec-member"
                    className="block text-sm font-bold"
                  >
                    Sample member
                  </label>
                  <select
                    id="admin-rec-member"
                    value={recMemberId}
                    onChange={(e) => setRecMemberId(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  >
                    {state.members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="admin-rec-reason"
                    className="block text-sm font-bold"
                  >
                    Reason
                  </label>
                  <input
                    id="admin-rec-reason"
                    type="text"
                    maxLength={240}
                    value={recReason}
                    onChange={(e) => setRecReason(e.target.value)}
                    placeholder="Sample recognition note"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Log recognition
                </button>
              </form>
            </section>

            {/* Warnings & Demerits Management */}
            <section className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <h2 className="font-display text-xl font-bold">
                Warnings &amp; demerits
              </h2>
              <form onSubmit={handleIssueWarning} className="space-y-3">
                <div>
                  <label
                    htmlFor="admin-warn-member"
                    className="block text-sm font-bold"
                  >
                    Sample member
                  </label>
                  <select
                    id="admin-warn-member"
                    value={warnMemberId}
                    onChange={(e) => setWarnMemberId(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  >
                    {state.members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.demerits} demerits)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="admin-warn-reason"
                    className="block text-sm font-bold"
                  >
                    Reason
                  </label>
                  <input
                    id="admin-warn-reason"
                    type="text"
                    maxLength={240}
                    value={warnReason}
                    onChange={(e) => setWarnReason(e.target.value)}
                    placeholder="Sample warning reason"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-3 text-sm text-[#23155B] dark:border-white/20 dark:bg-[#140B38] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
                >
                  Log sample warning (+1 demerit)
                </button>
              </form>
              <ul className="divide-y divide-[#23155B]/12 border-t border-[#23155B]/12 pt-2 dark:divide-white/12 dark:border-white/12">
                {state.warnings.map((w) => (
                  <li
                    key={w.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-bold">
                        {memberNameById.get(w.memberId) ?? 'Sample Member'} ·{' '}
                        {w.resolved ? 'Resolved' : 'Open'}
                      </p>
                      <p className="text-[#3B2E70] dark:text-[#E8E2FA]">
                        {w.reason}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          warnings: prev.warnings.map((item) =>
                            item.id === w.id
                              ? {...item, resolved: !item.resolved}
                              : item,
                          ),
                        }))
                      }
                      className="min-h-[44px] cursor-pointer rounded-full border border-[#23155B]/25 px-4 text-xs font-bold hover:border-[#FFB000] dark:border-white/25"
                    >
                      {w.resolved ? 'Reopen' : 'Resolve'}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Offer Letter Requests Queue */}
          <section className="space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
            <h2 className="font-display text-xl font-bold">
              Offer letter request queue (sample)
            </h2>
            <ul className="divide-y divide-[#23155B]/12 dark:divide-white/12">
              {state.offerRequests.map((req) => (
                <li
                  key={req.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-bold">
                      {req.roleTitle} · {req.status}
                    </p>
                    <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                      {memberNameById.get(req.memberId) ?? 'Sample Member'} ·{' '}
                      {req.note}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateOfferStatus(req.id, 'Approved')}
                      className="min-h-[44px] cursor-pointer rounded-full bg-[#FFB000] px-4 text-xs font-bold text-[#23155B]"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateOfferStatus(req.id, 'Declined')}
                      className="min-h-[44px] cursor-pointer rounded-full border border-[#23155B]/25 px-4 text-xs font-bold dark:border-white/25"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateOfferStatus(req.id, 'Pending')}
                      className="min-h-[44px] cursor-pointer rounded-full border border-[#23155B]/25 px-4 text-xs font-bold dark:border-white/25"
                    >
                      Pending
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </main>
  );
}
