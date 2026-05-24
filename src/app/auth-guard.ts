import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth';
// CanActivateFn : type de fonction Guard — recommande en Angular 21
export const authGuard: CanActivateFn = (route, state) => {
// inject() permet d'utiliser des services hors d'une classe
const authService = inject(AuthService);
const router = inject(Router);
if (authService.estConnecte()) {
return true; // ✅ Accès autorisé
}
// ❌ Non connecté : rediriger vers /login
console.log('Guard : accès refusé — redirection vers /login');
return router.createUrlTree(['/login']);
};