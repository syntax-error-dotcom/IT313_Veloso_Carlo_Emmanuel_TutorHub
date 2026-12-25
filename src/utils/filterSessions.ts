import type {Category, TutorSession} from '../types/tutoring'

export function filterSessions(
    sessions: TutorSession[],
    query: string,
    category: Category | 'All',
): TutorSession [] {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
        const matchesText = 
        s.subject.toLowerCase().includes(q) || s.tutor.toLowerCase().includes(q);
        const matchesCategory = category === 'All' || s.category === category;
        return matchesText && matchesCategory;
    })

}


