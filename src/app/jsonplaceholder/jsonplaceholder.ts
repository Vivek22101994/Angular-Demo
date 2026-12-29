import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Footer } from '../footer/footer';
import { HeaderComponent } from '../header/header';

interface JsonPlaceholderPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

@Component({
  imports: [HeaderComponent, Footer],
  selector: 'app-jsonplaceholder',
  styleUrl: './jsonplaceholder.css',
  templateUrl: './jsonplaceholder.html',
})
export class Jsonplaceholder implements OnInit {
  readonly posts = signal<JsonPlaceholderPost[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading.set(true);
    this.error.set('');

    this.http.get<JsonPlaceholderPost[]>('https://jsonplaceholder.typicode.com/posts').subscribe({
      next: (posts) => this.posts.set(posts),
      error: () => {
        this.posts.set([]);
        this.error.set('Unable to load posts. Please try again.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
