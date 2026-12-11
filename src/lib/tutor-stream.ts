type TutorEvent = { type: 'text'; text: string } | { type: 'done' } | { type: 'error'; message: string };
interface TutorChunk { text?: string; candidates?: { finishReason?: string }[]; }

/** Explicit completion distinguishes a finished answer from a broken connection. */
export function tutorEventResponse(source: AsyncIterable<TutorChunk>) {
  const encoder = new TextEncoder();
  const iterator = source[Symbol.asyncIterator]();
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: TutorEvent) => { if (!cancelled) controller.enqueue(encoder.encode(JSON.stringify(event) + '\n')); };
      let hasText = false;
      let finishReason: string | undefined;
      try {
        while (true) {
          const item = await iterator.next();
          if (item.done) break;
          const chunk = item.value;
          if (chunk.text) { hasText = true; send({ type: 'text', text: chunk.text }); }
          finishReason = chunk.candidates?.[0]?.finishReason || finishReason;
        }
        if (!hasText || finishReason !== 'STOP') {
          send({ type: 'error', message: finishReason === 'MAX_TOKENS' ? 'This answer reached its length limit. Please ask a shorter question or retry.' : 'Vera could not finish that answer. Please retry.' });
        } else send({ type: 'done' });
      } catch { send({ type: 'error', message: 'The answer was interrupted. Please try again.' }); }
      finally { try { controller.close(); } catch { /* client disconnected */ } }
    },
    async cancel() { cancelled = true; await iterator.return?.(); },
  });
  return new Response(stream, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', 'X-Content-Type-Options': 'nosniff' } });
}

export async function readTutorEvents(stream: ReadableStream<Uint8Array>, onText: (text: string) => void): Promise<string> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let answer = '';
  let completed = false;
  const consume = (line: string) => {
    if (!line.trim()) return;
    const event = JSON.parse(line) as TutorEvent;
    if (event.type === 'error') throw new Error(event.message);
    if (event.type === 'done') completed = true;
    else if (event.type === 'text' && typeof event.text === 'string' && !completed) {
      answer += event.text;
      onText(answer);
    }
  };
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) { buffer += decoder.decode(); break; }
      buffer += decoder.decode(value, { stream: true });
      let newline;
      while ((newline = buffer.indexOf('\n')) !== -1) {
        consume(buffer.slice(0, newline));
        buffer = buffer.slice(newline + 1);
      }
    }
    consume(buffer);
    if (!completed || !answer.trim()) throw new Error('The answer was interrupted. Please retry.');
    return answer.trim();
  } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
}
