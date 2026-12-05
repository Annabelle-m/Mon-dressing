import { TEXTS } from '@/core/constants/texts';
import { ScreenHeader } from '@/shared/components/ScreenHeader/ScreenHeader';
import { ScreenMessage } from '@/shared/components/ScreenMessage/ScreenMessage';
import { MorphologyForm } from '../components/MorphologyForm';
import { useMorphology } from '../hooks';
import styles from './MorphologyScreen.module.css';

export function MorphologyScreen() {
  const { data: morphology, isLoading, isError } = useMorphology();
  const T = TEXTS.morphology;

  if (isLoading) return <ScreenMessage>{TEXTS.common.loading}</ScreenMessage>;
  if (isError || !morphology) return <ScreenMessage>{TEXTS.common.error}</ScreenMessage>;

  return (
    <>
      <ScreenHeader title={T.title} showBack />
      <p className={styles.intro}>{T.intro}</p>
      <MorphologyForm saved={morphology} />
    </>
  );
}
