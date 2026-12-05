import { useEffect, useState } from 'react';
import { cutOutGarment } from './cutout';
import { renderOnWhite } from './studioRender';

export const PhotoVersion = { Studio: 'studio', Cutout: 'cutout', Original: 'original' } as const;
export type PhotoVersion = (typeof PhotoVersion)[keyof typeof PhotoVersion];

export type PhotoStatus = 'processing' | 'ready' | 'failed';

export interface PhotoOption {
  blob: Blob;
  url: string;
}

export type PhotoOptions = Partial<Record<PhotoVersion, PhotoOption>>;

const toOption = (blob: Blob): PhotoOption => ({ blob, url: URL.createObjectURL(blob) });

/**
 * Prépare les versions d'une photo : l'originale (toujours là), puis la détourée sur fond blanc
 * et la version « studio ». Si le détourage échoue, l'originale reste utilisable.
 */
export interface PhotoVersions {
  status: PhotoStatus;
  options: PhotoOptions;
}

export function usePhotoVersions(original: Blob | null): PhotoVersions {
  const [status, setStatus] = useState<PhotoStatus>('processing');
  const [options, setOptions] = useState<PhotoOptions>({});

  useEffect(() => {
    if (!original) return;
    let cancelled = false;
    const created: PhotoOption[] = [];
    const keep = (blob: Blob): PhotoOption => {
      const option = toOption(blob);
      created.push(option);
      return option;
    };

    setStatus('processing');
    setOptions({ [PhotoVersion.Original]: keep(original) });

    (async () => {
      try {
        const cutout = await cutOutGarment(original);
        const [plain, studio] = await Promise.all([renderOnWhite(cutout, false), renderOnWhite(cutout, true)]);
        if (cancelled) return;
        setOptions((current) => ({ ...current, [PhotoVersion.Cutout]: keep(plain), [PhotoVersion.Studio]: keep(studio) }));
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('failed');
      }
    })();

    return () => {
      cancelled = true;
      created.forEach((option) => URL.revokeObjectURL(option.url));
    };
  }, [original]);

  return { status, options };
}
