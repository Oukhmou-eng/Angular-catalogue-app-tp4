import { Component } from '@angular/core';

@Component({ standalone: true,
template: `
<h1>🏠 404 — Page introuvable</h1>
<p>L'URL demandée n'existe pas.</p>
<a routerLink="/accueil">Retour à l'accueil</a>
`
})

export class PageIntrouvable {}

