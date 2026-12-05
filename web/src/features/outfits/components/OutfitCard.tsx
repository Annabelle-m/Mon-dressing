import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { OCCASION_LABELS, SEASON_LABELS } from '@/core/constants/garment';
import { OUTFIT_THUMBNAILS_MAX } from '@/core/constants/limits';
import { TEXTS } from '@/core/constants/texts';
import { Chip } from '@/shared/components/Chip/Chip';
import type { Garment } from '@/features/wardrobe/types';
import type { OutfitDraft } from '../types';
import { OutfitCollage } from './OutfitCollage';
import { OutfitPieces } from './OutfitPieces';
import styles from './OutfitCard.module.css';

interface OutfitCardProps {
  outfit: OutfitDraft;
  garments: Garment[];
  to?: string;
  actions?: ReactNode;
  /** « collage » : visuel planche de tendance + liste des pièces ; « thumbs » : miniatures compactes. */
  visual?: 'thumbs' | 'collage';
}

export function OutfitCard({ outfit, garments, to, actions, visual = 'thumbs' }: OutfitCardProps) {
  const content = (
    <>
      {visual === 'collage' ? (
        <OutfitCollage garments={garments} />
      ) : (
        <div className={styles.thumbs}>
          {garments.slice(0, OUTFIT_THUMBNAILS_MAX).map((g) => (
            <img key={g.id} className={styles.thumb} src={g.imageUrl} alt={g.name} loading="lazy" />
          ))}
        </div>
      )}
      <h3 className={styles.title}>{outfit.title}</h3>
      <p className={styles.description}>{outfit.description}</p>
      <div className={styles.meta}>
        {outfit.occasion && <Chip label={OCCASION_LABELS[outfit.occasion]} />}
        {outfit.season && <Chip label={SEASON_LABELS[outfit.season]} />}
        <Chip label={outfit.source === 'manual' ? TEXTS.outfits.sourceManual : TEXTS.outfits.sourceAi} />
      </div>
      {visual === 'collage' && <OutfitPieces garments={garments} />}
    </>
  );
  return (
    <article className={styles.card}>
      {to ? <Link to={to} className={styles.link}>{content}</Link> : content}
      {actions && <div className={styles.actions}>{actions}</div>}
    </article>
  );
}
