import { Component } from '@angular/core';
import { HeroFeatureCard } from './hero-feature-card/hero-feature-card';
import { HERO_FEATURES } from '../../constants/hero-feature-description.constant';
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [HeroFeatureCard],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})


export class Hero {
features = HERO_FEATURES;
}
