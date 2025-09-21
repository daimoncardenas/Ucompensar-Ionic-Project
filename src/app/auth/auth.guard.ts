import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const { value: token } = await Preferences.get({ key: 'auth_token' });
  if (token) return true;
  router.navigateByUrl('/login', { replaceUrl: true });
  return false;
};