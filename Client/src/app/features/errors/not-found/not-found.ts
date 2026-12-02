import { Component, inject } from '@angular/core';

import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {
  private router = inject(Router);

  invalidRoute = this.router.getCurrentNavigation()?.finalUrl?.toString() ?? this.router.url;
}
