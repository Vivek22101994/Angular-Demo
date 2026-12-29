import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Jsonplaceholder } from './jsonplaceholder';

describe('Jsonplaceholder', () => {
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jsonplaceholder],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('loads posts from JSONPlaceholder', () => {
    const fixture = TestBed.createComponent(Jsonplaceholder);
    fixture.detectChanges();

    const request = httpTestingController.expectOne('https://jsonplaceholder.typicode.com/posts');
    expect(request.request.method).toBe('GET');

    request.flush([{ id: 1, userId: 2, title: 'Hello', body: 'Post content' }]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Hello');
    expect(fixture.nativeElement.textContent).toContain('Post content');
  });

  it('shows an error and retry control when loading fails', () => {
    const fixture = TestBed.createComponent(Jsonplaceholder);
    fixture.detectChanges();

    httpTestingController.expectOne('https://jsonplaceholder.typicode.com/posts').flush(
      { message: 'Unavailable' },
      { status: 500, statusText: 'Server Error' },
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Unable to load posts');
    expect(fixture.nativeElement.querySelector('button')).not.toBeNull();
  });
});
