import { cx } from '@/core/utils/cx';
import type { Garment } from '@/features/wardrobe/types';
import type { ChatMessage } from '../types';
import styles from './MessageBubble.module.css';

export function MessageBubble({ message, garments }: { message: ChatMessage; garments: Garment[] }) {
  return (
    <div className={cx(styles.bubble, styles[message.role])}>
      {message.content}
      {garments.length > 0 && (
        <div className={styles.thumbs}>
          {garments.map((g) => <img key={g.id} className={styles.thumb} src={g.imageUrl} alt={g.name} />)}
        </div>
      )}
    </div>
  );
}
