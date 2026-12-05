import { useState, type FormEvent } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { resolveGarments } from '@/features/outfits/garmentLookup';
import { useGarments } from '@/features/wardrobe/hooks';
import { MessageBubble } from '../components/MessageBubble';
import { useStylistChat } from '../useStylistChat';
import styles from './StylistScreen.module.css';
import fieldStyles from '@/shared/components/Field/Field.module.css';

export function StylistScreen() {
  const { data: garments = [] } = useGarments();
  const { messages, pending, send } = useStylistChat(garments);
  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    if (!value || pending) return;
    setText('');
    void send(value);
  };

  return (
    <>
      <ScreenHeader title={TEXTS.stylist.title} />
      <div className={styles.messages}>
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} garments={resolveGarments(m.garmentIds, garments)} />
        ))}
      </div>
      <form className={styles.composer} onSubmit={handleSubmit}>
        <input className={fieldStyles.input} value={text} maxLength={500} placeholder={TEXTS.stylist.placeholder} onChange={(e) => setText(e.target.value)} />
        <Button type="submit" icon="sparkle" loading={pending} aria-label={TEXTS.stylist.send} />
      </form>
    </>
  );
}
