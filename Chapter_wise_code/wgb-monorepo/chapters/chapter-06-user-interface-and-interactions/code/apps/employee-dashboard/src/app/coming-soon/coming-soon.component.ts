import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';

@Component({
  selector: 'wgb-coming-soon',
  standalone: true,
  imports: [AsyncPipe],
  template: `<p>This view is built out in {{ chapter$ | async }}.</p>`,
})
export class ComingSoonComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly chapter$ = this.route.data.pipe(
    map((data) => data['chapter'] ?? 'a later chapter'),
  );
}
