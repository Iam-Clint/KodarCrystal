import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Loader2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CrystalLogo } from '@/components/Navbar';
import { authCardClass, authFieldClass, authInputClass, cardVariants } from '@/components/auth-motion';

export const Route = createFileRoute('/forgot-password')({
  head: () => ({
    meta: [
      { title: 'Forgot your password — Crystal.dev' },
      { name: 'description', content: 'Request a six-digit verification code to reset your Crystal password.' },
      { property: 'og:title', content: 'Forgot your password — Crystal.dev' },
      { property: 'og:description', content: 'Recover access to your Crystal account with a six-digit verification code.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setLoading(false);
      void navigate({ to: '/verify', search: { from: 'reset', email } });
    }, 1000);
    return () => clearTimeout(timer);
  }, [loading, email, navigate]);

  return (
    <main className="auth-flow relative flex min-h-[calc(100dvh-3.5rem)] items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <motion.div variants={cardVariants} initial="hidden" animate="show" className={authCardClass}>
        <CrystalLogo className="mx-auto h-9 w-9" />
        <h1 className="mt-4 text-center text-3xl">Forgot your password?</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">Enter your email and we'll send a 6-digit code.</p>
        <form className="mt-6 space-y-3" onSubmit={(event) => { event.preventDefault(); setLoading(true); }}>
          <label className={authFieldClass}>
            <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input aria-label="Email address" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className={authInputClass} />
          </label>
          <Button type="submit" disabled={loading} className="btn-brand min-h-11 w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send code'}
          </Button>
        </form>
        <Link to="/login" className="mt-4 flex min-h-11 items-center justify-center text-sm text-muted-foreground hover:text-foreground">Back to login</Link>
      </motion.div>
    </main>
  );
}
