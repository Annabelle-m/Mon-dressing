import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { useMorphology } from '@/features/morphology/hooks';
import type { Garment } from '@/features/wardrobe/types';
import { askStylist } from './stylist.api';
import type { ChatMessage } from './types';

const WELCOME: ChatMessage = { role: 'assistant', content: TEXTS.stylist.welcome, garmentIds: [] };

export function useStylistChat(garments: Garment[]) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [pending, setPending] = useState(false);
  const { data: morphology } = useMorphology();

  const send = async (text: string) => {
    const userMessage: ChatMessage = { role: 'user', content: text, garmentIds: [] };
    setMessages((current) => [...current, userMessage]);
    setPending(true);
    try {
      const history = messages.filter((m) => m !== WELCOME);
      const response = await askStylist(text, garments, history, morphology);
      setMessages((current) => [...current, { role: 'assistant', content: response.reply, garmentIds: response.garment_ids }]);
    } catch (e) {
      const content = e instanceof Error ? e.message : TEXTS.common.error;
      setMessages((current) => [...current, { role: 'assistant', content, garmentIds: [] }]);
    } finally {
      setPending(false);
    }
  };

  return { messages, pending, send };
}
