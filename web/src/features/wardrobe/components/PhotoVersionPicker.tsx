import { useEffect, useState } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { PhotoVersion, type PhotoVersions } from '../photo/usePhotoVersions';
import { Spinner } from '@/shared/components/Spinner/Spinner';
import { GarmentPhoto } from './GarmentPhoto';
import styles from './PhotoVersionPicker.module.css';

const ORDER: PhotoVersion[] = [PhotoVersion.Studio, PhotoVersion.Cutout, PhotoVersion.Original];

interface PhotoVersionPickerProps {
  photo: PhotoVersions;
  alt: string;
  inactive: boolean;
  /** Reçoit l'image à enregistrer à chaque changement de version. */
  onChange: (image: Blob) => void;
}

/** Aperçu de la photo et choix entre la version studio, la version détourée et l'originale. */
export function PhotoVersionPicker({ photo, alt, inactive, onChange }: PhotoVersionPickerProps) {
  const { status, options } = photo;
  const [chosen, setChosen] = useState<PhotoVersion | null>(null);
  const current: PhotoVersion = chosen ?? (options[PhotoVersion.Studio] ? PhotoVersion.Studio : PhotoVersion.Original);
  const selected = options[current] ?? options[PhotoVersion.Original];

  // La version affichée est toujours celle qui sera enregistrée.
  useEffect(() => {
    if (selected) onChange(selected.blob);
  }, [selected, onChange]);

  return (
    <div className={styles.picker}>
      {selected && <GarmentPhoto url={selected.url} alt={alt} inactive={inactive} />}
      {status === 'processing' && <p className={styles.status}><Spinner size={16} />{TEXTS.photoStudio.processing}</p>}
      {status === 'failed' && <p className={styles.status}>{TEXTS.photoStudio.failed}</p>}
      {status === 'ready' && (
        <div className={styles.choices} role="radiogroup" aria-label={TEXTS.photoStudio.title}>
          {ORDER.map((version) => {
            const option = options[version];
            if (!option) return null;
            return (
              <button key={version} type="button" role="radio" aria-checked={current === version} className={cx(styles.choice, current === version && styles.active)} onClick={() => setChosen(version)}>
                <img className={styles.thumb} src={option.url} alt="" />
                <span>{TEXTS.photoStudio.versions[version]}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
