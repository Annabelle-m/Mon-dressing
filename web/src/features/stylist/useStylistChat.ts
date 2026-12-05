import { useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { useMorphology } from '@/features/morphology/hooks';
import { useDislikedOutfits, useOutfits } from '@/features/outfits/hooks';
import { buildTaste } from '@/features/outfits/taste';
import type { Garment } from '@/features/wardrobe/types';
import { askStylist } from './stylist.api';
import type { ChatMessage, ChatResponseDto } from './types';

const assistantMessage = (content: string, extra: Partial<ChatMessage> = {}): ChatMessage => ({
  role: 'assistant', content, garmentIds: [], outfits: [], garmentDraft: null, ...extra,
});

const WELCOME = assistantMessage(TEXTS.stylist.welcome);

const fromResponse = (response: ChatResponseDto): ChatMessage =>
  assistantMessage(response.reply, {
    garmentIds: response.garment_ids,
    outfits: response.outfits.map((outfit) => ({ garmentIds: outfit.garment_ids, score: outfit.score })),
    garmentDraft: response.garment_draft,
  });

export function useStylistChat(garments: Garment[]) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [pending, setPending] = useState(false);
  const { data: morphology } = useMorphology();
  const { data: outfits = [] } = useOutfits();
  const { data: dislikedHistory = [] } = useDislikedOutfits();

  const send = async (text: string) => {
    const userMessage: ChatMessage = { role: 'user', content: text, garmentIds: [], outfits: [], garmentDraft: null };
    setMessages((current) => [...current, userMessage]);
    setPending(true);
    try {
      const history = messages.filter((m) => m !== WELCOME);
      const response = await askStylist({ message: text, garments, history, morphology, ...buildTaste(outfits, dislikedHistory) });
      setMessages((current) => [...current, fromResponse(response)]);
    } catch (e) {
      setMessages((current) => [...current, assistantMessage(e instanceof Error ? e.message : TEXTS.common.error)]);
    } finally {
      setPending(false);
    }
  };

  return { messages, pending, send };
}
