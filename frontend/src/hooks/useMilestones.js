import { useEffect } from 'react';
import { useToast } from '../context/ToastContext.jsx';
import { newMilestones } from '../utils/learning.js';

const STORAGE_KEY = 'muonglab.milestones.';

export default function useMilestones(overview, userId) {
    const toast = useToast();
    useEffect(() => {
        if (!!overview?.badges && !!userId) {
            try {
                const { now, messages } = newMilestones(JSON.parse(localStorage.getItem(STORAGE_KEY + userId)), overview);
                localStorage.setItem(STORAGE_KEY + userId, JSON.stringify(now));
                messages.slice(0, 3).forEach((message) => toast(message, { tone: 'award', duration: 6000 }));
            } catch {}
        }
    }, [overview, userId, toast]);
}
