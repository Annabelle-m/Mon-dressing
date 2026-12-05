import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { resolveGarments } from '@/features/outfits/garmentLookup';
import type { Garment } from '@/features/wardrobe/types';
import type { ChatMessage } from '../types';
import { ChatOutfitCard } from './ChatOutfitCard';
import styles from './MessageBubble.module.css';

export function MessageBubble({ message, wardrobe }: { message: ChatMessage; wardrobe: Garment[] }) {
  const garments = resolveGarments(message.garmentIds, wardrobe);
  return (
    <div className={cx(styles.bubble, styles[message.role], message.outfits.length > 0 && styles.wide)}>
      {message.content}
      {garments.length > 0 && (
        <div className={styles.thumbs}>
          {garments.map((g) => <img key={g.id} className={styles.thumb} src={g.imageUrl} alt={g.name} />)}
        </div>
      )}
      {message.outfits.map((outfit) => (
        <ChatOutfitCard key={outfit.garmentIds.join()} outfit={outfit} garments={resolveGarments(outfit.garmentIds, wardrobe)} />
      ))}
      {message.garmentDraft && (
        <Link className={styles.addLink} to={ROUTES.wardrobeAdd} state={{ draft: message.garmentDraft }}>
          {TEXTS.stylist.addToWardrobe}
        </Link>
      )}
    </div>
  );
}
