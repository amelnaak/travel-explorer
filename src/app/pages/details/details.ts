import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { onAuthStateChanged, Unsubscribe, User } from 'firebase/auth';
import { auth } from '../../firebase';
import { Destination, DESTINATIONS } from '../../data/destinations.data';
import { CommentsService } from '../../services/comments.service';

interface Review {
  id: string;
  userId: string;
  userName: string;
  comment: string;
  date: string;
  time: number;
}

@Component({
  selector: 'app-details',
  imports: [RouterLink, ReactiveFormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit, OnDestroy {
  destination?: Destination;

  reviews = signal<Review[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  user = signal<User | null>(null);
  authReady = signal(false);
  showForm = signal(false);
  sending = signal(false);
  formError = signal('');

  form = new FormGroup({
    comment: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(500)],
    }),
  });

  private unsubscribeAuth?: Unsubscribe;

  constructor(
    private route: ActivatedRoute,
    private commentsService: CommentsService
  ) {}

  async ngOnInit() {
    this.unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      this.user.set(u);
      this.authReady.set(true);
    });

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.destination = DESTINATIONS.find(d => d.id === id);

    if (this.destination) {
      await this.loadReviews();
    }
    this.loading.set(false);
  }

  ngOnDestroy() {
    this.unsubscribeAuth?.();
  }

  async loadReviews() {
    if (!this.destination) return;
    this.errorMessage.set('');

    try {
      const comments = await this.commentsService.getComments(this.destination.id);

      const list: Review[] = comments.map(c => {
        const created = c.createdAt?.toDate();
        return {
          id: c.id ?? '',
          userId: c.userId ?? '',
          userName: c.userName ?? 'Anonyme',
          comment: c.comment ?? '',
          date: created ? created.toLocaleDateString('fr-FR') : '',
          time: created ? created.getTime() : 0,
        };
      });

      list.sort((a, b) => b.time - a.time);
      this.reviews.set(list);
    } catch (error) {
      console.error(error);
      this.errorMessage.set(`Impossible de charger les avis (${(error as any).code}).`);
    }
  }

  toggleForm() {
    this.showForm.update(v => !v);
    this.formError.set('');
  }

  async addComment() {
    const user = this.user();
    const text = this.form.controls.comment.value.trim();

    if (!user || !this.destination || this.form.invalid || text.length < 3) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);
    this.formError.set('');

    try {
      await this.commentsService.addComment({
        destinationId: this.destination.id,
        userId: user.uid,
        userName: user.displayName || 'User',
        comment: text,
      });

      this.form.reset();
      this.showForm.set(false);
      await this.loadReviews();
    } catch (error) {
      console.error(error);
      this.formError.set(`Could not send your comment (${(error as any).code}).`);
    }

    this.sending.set(false);
  }

  async deleteComment(id: string) {
    if (!confirm('Delete this comment?')) return;

    try {
      await this.commentsService.deleteComment(id);
      await this.loadReviews();
    } catch (error) {
      console.error(error);
      this.errorMessage.set(`Could not delete (${(error as any).code}).`);
    }
  }
}