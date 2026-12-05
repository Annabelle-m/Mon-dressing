import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { TEXTS } from '@/core/constants/texts';
import { Button } from '@/shared/components/Button/Button';
import { CheckEmailPanel } from '../components/CheckEmailPanel';
import { EmailPasswordForm } from '../components/EmailPasswordForm';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';
import { GoogleButton } from '../components/GoogleButton';
import { useAuth } from '../useAuth';
import styles from './LoginScreen.module.css';

type Step = 'signIn' | 'signUp' | 'forgot' | 'checkSignUp' | 'checkReset';

export function LoginScreen() {
  const { session } = useAuth();
  const [step, setStep] = useState<Step>('signIn');
  const [email, setEmail] = useState('');

  if (session) return <Navigate to={ROUTES.home} replace />;

  const goSignIn = () => setStep('signIn');
  const isSignUp = step === 'signUp';

  return (
    <main className={styles.screen}>
      <h1 className={styles.brand}>{TEXTS.appName}</h1>
      <p className={styles.tagline}>{TEXTS.auth.tagline}</p>

      {(step === 'signIn' || step === 'signUp') && (
        <>
          <EmailPasswordForm
            key={step}
            isSignUp={isSignUp}
            email={email}
            onEmailChange={setEmail}
            onConfirmationSent={() => setStep('checkSignUp')}
            onForgot={() => setStep('forgot')}
          />
          <GoogleButton />
          <Button variant="ghost" onClick={() => setStep(isSignUp ? 'signIn' : 'signUp')}>
            {isSignUp ? TEXTS.auth.toSignIn : TEXTS.auth.toSignUp}
          </Button>
        </>
      )}
      {step === 'forgot' && (
        <ForgotPasswordForm initialEmail={email} onBack={goSignIn} onSent={(sent) => { setEmail(sent); setStep('checkReset'); }} />
      )}
      {step === 'checkSignUp' && <CheckEmailPanel kind="signUp" email={email} onBack={goSignIn} />}
      {step === 'checkReset' && <CheckEmailPanel kind="reset" email={email} onBack={goSignIn} />}
    </main>
  );
}
