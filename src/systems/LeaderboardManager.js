const STORAGE_KEY = 'moonlander-retro-leaderboard';
const MAX_ENTRIES = 10;

export class LeaderboardManager {
    getEntries() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            const entries = JSON.parse(raw);
            return entries.sort((a, b) => b.score - a.score).slice(0, MAX_ENTRIES);
        } catch {
            return [];
        }
    }

    isHighScore(score) {
        if (score <= 0) return false;
        const entries = this.getEntries();
        return entries.length < MAX_ENTRIES || score > entries[entries.length - 1].score;
    }

    addEntry(initials, score, level) {
        const entries = this.getEntries();
        const entry = { initials: initials.toUpperCase().slice(0, 3), score, level };
        entries.push(entry);
        entries.sort((a, b) => b.score - a.score);
        const trimmed = entries.slice(0, MAX_ENTRIES);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
        } catch {
            // localStorage full or unavailable
        }
        return trimmed.indexOf(entry) + 1; // 1-based rank
    }
}
