import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { Button, Card, Stack, TextField } from '@wgb/design-system';
import { useAuth } from '@wgb/auth-react';

/**
 * Chapter 8's book guidance is Authorization Code Flow + PKCE against an
 * external OIDC provider (Azure AD/Okta) - "applications will never store
 * client secrets in front-end apps; they will use PKCE for public
 * clients." This repo has no external IdP to redirect to, so this page is
 * a deliberate, clearly-labeled stand-in: a same-origin form that calls
 * bff-customer's `/auth/login` directly. Everything downstream of that
 * call - token issuance, HttpOnly refresh cookie, rotation, reuse
 * detection, RBAC - is the real thing described in this chapter's README,
 * not simplified along with the login screen.
 *
 * Try any seeded email from libs/sample-data/src/data/customers.json,
 * e.g. maria.alvarez@example.com - any password is accepted.
 */
export function LoginPage() {
  const { status, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (status === 'authenticated') {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email);
    } catch {
      setError('Something went wrong signing you in.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={{ maxWidth: 380, margin: '64px auto' }}>
      <Card title="Sign in to WGB">
        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="4">
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              hint="Demo IdP - try maria.alvarez@example.com"
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              hint="Any value is accepted in this demo."
              required
            />
            {error && (
              <p role="alert" style={{ color: 'var(--wgb-color-semantic-danger-600, #c4322f)' }}>
                {error}
              </p>
            )}
            <Button type="submit" isLoading={isSubmitting}>
              Sign in
            </Button>
          </Stack>
        </form>
      </Card>
    </div>
  );
}
