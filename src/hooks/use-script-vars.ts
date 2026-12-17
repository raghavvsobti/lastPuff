import { after } from '@/content';
import type { Vars } from '@/logic/copy';
import { useApp } from '@/store';
import { derive } from '@/store/derived';

import { useNow } from './use-now';

/** [hardest time] if empty (placeholder table in the copy). */
export const HARD_TIME_FALLBACK = 'your hard time';

/** [support name] if empty (placeholder table in content/exercises_integration.md). No screen saves a support name yet. */
export const SUPPORT_NAME_FALLBACK = 'someone you trust';

/** Values for the on-screen ("Screen:") lines of craving scripts, with the copy's "If empty" rules. */
export function useScriptVars(): Vars {
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  return {
    'reason 1': s.reasons[0],
    'reason 2': s.reasons[1],
    'reason 3': s.reasons[2],
    'day X': d.daysFree === 0 ? undefined : d.daysFree,
    'total free days': d.totalFreeDays,
    'my no line': d.noLine,
    'my plan': s.eveningPlan ?? after.hardTimePlan.options[0],
    'money saved': d.saved > 0 ? d.savedText : undefined,
    goal: s.goal?.text,
    // [buddy name] if empty: "my buddy"
    'buddy name': 'my buddy',
    'hardest time': s.numbers?.hardTime ?? HARD_TIME_FALLBACK,
  };
}

/**
 * Values for the "Today in real life" task texts and their check-in replies. Placeholders
 * with no saved value and no "If empty" text ([place], [morning thing], ...) stay unset,
 * so fillOrDrop() hides their sentence.
 */
export function useTaskVars(): Vars {
  const vars = useScriptVars();
  const contact = useApp((x) => x.contact?.name);
  const trigger = useApp((x) => x.triggers[0]);
  const usesPerDay = useApp((x) => x.numbers?.usesPerDay);
  return {
    ...vars,
    'support name': SUPPORT_NAME_FALLBACK,
    'contact name': contact,
    'trigger 1': trigger,
    'uses per day': usesPerDay,
  };
}
