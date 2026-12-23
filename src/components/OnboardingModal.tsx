import React, { useEffect, useRef, useState } from 'react';
import { Check, Eye, Hash, Rocket, Sparkles, Users, X } from 'lucide-react';
import type { StudentRecord } from '../types/leaderboard';

export interface OnboardingModalProps {
  isOpen: boolean;
  canClose: boolean;
  defaultRoomCode: string;
  existingStudents: StudentRecord[];
  onJoinAsStudent: (name: string, avatar: string, roomCode: string) => void;
  onJoinAsObserver: (roomCode: string) => void;
  onClose?: () => void;
}

const AVATARS = ['🦊', '🦁', '🐼', '🚀', '⚡', '🦉', '🐯', '🦄', '🎮', '🧠', '🌟', '🐱'] as const;

function sanitizeRoomCode(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[çÇ]/g, 'C')
    .replace(/[ğĞ]/g, 'G')
    .replace(/[ıİ]/g, 'I')
    .replace(/[öÖ]/g, 'O')
    .replace(/[şŞ]/g, 'S')
    .replace(/[üÜ]/g, 'U')
    .toUpperCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^A-Z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 20);
  return cleaned || fallback || '7-SINIF';
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  canClose,
  defaultRoomCode,
  existingStudents,
  onJoinAsStudent,
  onJoinAsObserver,
  onClose,
}) => {
  const [name, setName] = useState<string>('');
  const [avatar, setAvatar] = useState<string>(AVATARS[0]);
  const [roomCodeInput, setRoomCodeInput] = useState<string>(defaultRoomCode || '7-SINIF');
  const [showRoomEditor, setShowRoomEditor] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [selectedExistingId, setSelectedExistingId] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setRoomCodeInput(defaultRoomCode || '7-SINIF');
    setErrorMsg('');
    setSelectedExistingId(null);
    const id = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(id);
  }, [isOpen, defaultRoomCode]);

  useEffect(() => {
    if (!isOpen || !canClose) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, canClose, onClose]);

  if (!isOpen) return null;

  const effectiveRoomCode = sanitizeRoomCode(roomCodeInput, defaultRoomCode || '7-SINIF');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setErrorMsg('Lütfen en az 2 harfli bir ad veya takma ad yaz (ör. Zeynep, Efe)!');
      nameInputRef.current?.focus();
      return;
    }
    setErrorMsg('');
    onJoinAsStudent(trimmed.slice(0, 24), avatar, effectiveRoomCode);
  };

  const handleQuickPickStudent = (student: StudentRecord) => {
    setName(student.name.slice(0, 24));
    setAvatar(student.avatar || AVATARS[0]);
    setSelectedExistingId(student.studentId);
    setErrorMsg('');
  };

  const handleObserverClick = () => {
    onJoinAsObserver(effectiveRoomCode);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-md sm:p-5 print:hidden"
      onClick={() => {
        if (canClose) onClose?.();
      }}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Header */}
        <div className="relative bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-6 text-white sm:px-7">
          {canClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
          )}

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            7. Sınıf 1. Dönem 2. Yazılı Kampı
          </div>
          <h2
            id="onboarding-modal-title"
            className="mt-2.5 text-2xl font-black tracking-tight sm:text-[26px]"
          >
            7. Sınıf Yazılı Kampı&apos;na Hoş Geldin! 🚀
          </h2>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-white/90 sm:text-sm">
            Adını yazarak tüm çalışma süreni, doğru-yanlışlarını ve yazılı notlarını kaydet;
            arkadaşlarınla aynı tabloda yarış!
          </p>
        </div>

        {/* Scrollable Form Body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {/* Quick Pick Existing Students */}
          {existingStudents.length > 0 && (
            <div className="mb-5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <Users className="h-3.5 w-3.5" />
                Bu Odadaki Öğrenciler (Hızlı Giriş)
              </div>
              <div className="flex flex-wrap gap-2">
                {existingStudents.map((st) => {
                  const isPicked = selectedExistingId === st.studentId;
                  return (
                    <button
                      key={st.studentId}
                      type="button"
                      onClick={() => handleQuickPickStudent(st)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition active:translate-y-0.5 ${
                        isPicked
                          ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                          : 'border-indigo-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-500'
                      }`}
                    >
                      <span className="text-sm leading-none">{st.avatar}</span>
                      <span>{st.name}</span>
                      {isPicked && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label
                htmlFor="onboarding-name-input"
                className="mb-1.5 flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                <span>Adın veya Takma Adın</span>
                <span className="font-semibold text-slate-400">{name.trim().length}/24</span>
              </label>
              <div className="relative">
                <input
                  ref={nameInputRef}
                  id="onboarding-name-input"
                  type="text"
                  maxLength={24}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSelectedExistingId(null);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Örn: Deniz, Zeynep, Efe..."
                  className={`w-full rounded-2xl border-2 px-4 py-3 text-base font-bold text-slate-900 outline-none transition dark:text-white ${
                    errorMsg
                      ? 'border-rose-400 bg-rose-50/50 focus:border-rose-500 dark:border-rose-600 dark:bg-rose-950/30 dark:focus:bg-rose-950/50'
                      : 'border-slate-200 bg-slate-50 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900'
                  }`}
                />
              </div>
              {errorMsg ? (
                <p className="mt-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              ) : (
                <p className="mt-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Bu isim sağdaki &ldquo;Kim Ne Kadar Çalışmış?&rdquo; tablosunda görünür.
                </p>
              )}
            </div>

            {/* Avatar Picker */}
            <div>
              <div className="mb-2 text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Avatarını Seç
              </div>
              <div className="grid grid-cols-6 gap-2">
                {AVATARS.map((emoji) => {
                  const selected = avatar === emoji;
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setAvatar(emoji)}
                      aria-label={`Avatar ${emoji}`}
                      aria-pressed={selected}
                      className={`flex h-11 items-center justify-center rounded-2xl border-2 text-2xl transition active:scale-95 ${
                        selected
                          ? 'scale-105 border-indigo-600 bg-indigo-50 shadow-sm ring-2 ring-indigo-500/25 dark:border-indigo-400 dark:bg-indigo-950/60'
                          : 'border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-500 dark:hover:bg-slate-700'
                      }`}
                    >
                      {emoji}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Collapsible Room Code */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Hash className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      Çalışma Odası Kodu:{' '}
                      <span className="rounded-md bg-indigo-100 px-1.5 py-0.5 font-mono text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {effectiveRoomCode}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRoomEditor((prev) => !prev)}
                  className="text-xs font-extrabold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {showRoomEditor ? 'Gizle' : 'Değiştir'}
                </button>
              </div>

              {showRoomEditor && (
                <div className="mt-2.5">
                  <input
                    type="text"
                    maxLength={20}
                    value={roomCodeInput}
                    onChange={(e) => setRoomCodeInput(e.target.value.toLocaleUpperCase('tr-TR'))}
                    placeholder="Örn: 7B-SINIFI"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-sm font-bold text-slate-900 uppercase outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              )}

              <p className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Arkadaşlarınla aynı oda kodunu girerseniz aynı tabloda yarışırsınız!
              </p>
            </div>

            {/* Primary CTA */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-base font-black text-white shadow-md transition hover:brightness-110 active:translate-y-0.5"
            >
              <Rocket className="h-5 w-5" />
              <span>Kampa Başla! 🎯</span>
            </button>
          </form>

          {/* Secondary Observer Mode */}
          <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={handleObserverClick}
              className="group flex w-full flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 px-4 py-3 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 group-hover:text-indigo-700 dark:text-slate-200 dark:group-hover:text-indigo-300">
                <Eye className="h-4 w-4 text-indigo-500" />
                Sadece Takip Et (Abi / Abla / Veli Modu)
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Liderlik tablosuna öğrenci eklemeden kardeşinin çalışma süresini ve
                doğru/yanlışlarını incele.
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
