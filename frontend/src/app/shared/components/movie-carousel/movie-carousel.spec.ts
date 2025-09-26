import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieCarousel } from './movie-carousel';

describe('MovieCarousel', () => {
  let component: MovieCarousel;
  let fixture: ComponentFixture<MovieCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MovieCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieCarousel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
