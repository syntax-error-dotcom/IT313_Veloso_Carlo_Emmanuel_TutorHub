import type { TutorSession } from '@/types/tutoring';

export function hasConflict(candidate: TutorSession, bookedSessions: TutorSession[]) {
  return bookedSessions.find((s) =>
    s.id !== candidate.id &&
    s.day === candidate.day &&
    candidate.start_time < s.end_time &&
    candidate.end_time > s.start_time,
  ) ?? null;
}