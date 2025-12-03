import { describe, expect, it } from 'vitest';
import { signupSchema } from './auth';

describe('signup schema', () => {
  it('accepts valid payload', () => {
    const valid = {
      email: 'a@b.com',
      name: 'Abc',
      password: 'Abcdef1!',
      confirmPassword: 'Abcdef1!',
    };
    expect(() => signupSchema.parse(valid)).not.toThrow();
  });

  it('rejects weak password', () => {
    const bad = {
      email: 'a@b.com',
      name: 'Abc',
      password: 'short',
      confirmPassword: 'short',
    };
    expect(() => signupSchema.parse(bad)).toThrow();
  });
});
