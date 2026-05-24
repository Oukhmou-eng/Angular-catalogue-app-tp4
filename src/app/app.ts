
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
@Component({
selector: 'app-root',
standalone: true,
imports: [
RouterOutlet, // OBLIGATOIRE pour <router-outlet>
Navbar, // Barre de nav toujours visible
],
template: `
<!-- La navbar est fixe, toujours visible -->
<app-navbar></app-navbar>
<!-- Zone d'affichage dynamique : change selon l'URL -->
<main class="contenu-principal">
<router-outlet></router-outlet>
</main>
`
})
export class App {}