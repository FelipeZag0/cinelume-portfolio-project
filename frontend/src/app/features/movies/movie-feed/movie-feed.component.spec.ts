import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieFeedComponent } from './movie-feed.component';

describe('MovieFeed', () => {
  let component: MovieFeedComponent;
  let fixture: ComponentFixture<MovieFeedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MovieFeedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieFeedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
