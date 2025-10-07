import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero-feature-card',
  standalone: true,
  imports: [],
  templateUrl: './hero-feature-card.html',
  styleUrl: './hero-feature-card.scss'
})
export class HeroFeatureCard {
  @Input({required: true}) title !: string;
  @Input({required: true}) desrecption !: string;
}
