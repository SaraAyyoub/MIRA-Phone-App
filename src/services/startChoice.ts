import { supabase } from '@/lib/supabase';

export type StartChoice = 'come' | 'stay';

const REPEAT_MS = 1000;
const GIVE_UP_MS = 60_000;

let stopPrevious: (() => void) | null = null;

export function tellRobotHowToStart(sessionId: string, choice: StartChoice): void {
  stopPrevious?.();
  const id = Math.random().toString(36).slice(2, 12) || '0';
  const channel = supabase.channel(`mira-start-${sessionId}`);
  let repeat: ReturnType<typeof setInterval> | undefined;
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    clearInterval(repeat);
    clearTimeout(giveUp);
    if (stopPrevious === stop) stopPrevious = null;
    void supabase.removeChannel(channel);
  };
  const giveUp = setTimeout(stop, GIVE_UP_MS);
  stopPrevious = stop;
  const send = () => {
    void channel.send({ type: 'broadcast', event: 'choice', payload: { choice, id } });
  };
  channel
    .on('broadcast', { event: 'taken' }, (message) => {
      if (message.payload?.id === id) stop();
    })
    .subscribe((status) => {
      if (status !== 'SUBSCRIBED' || stopped) return;
      clearInterval(repeat);
      send();
      repeat = setInterval(send, REPEAT_MS);
    });
}
