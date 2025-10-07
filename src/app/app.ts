import { Component, ViewChild, inject, signal} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatInputModule } from '@angular/material/input';
import { SideBarSignal } from './shared/signals/sidebar.signal';
import { ScreenSize } from './shared/directives/screen-size';
import { ScreenSizeSignal } from './shared/signals/screen-size.signal';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatSidenavModule, Header, Footer,
    CommonModule, MatButtonModule, MatFormFieldModule, 
    MatInputModule, MatCheckboxModule,
    ScreenSize, RouterLink,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected readonly title = signal('Angular_Base_Theme');
  showFiller = false;
  sidebarSignal = inject(SideBarSignal);
  screenSignal = inject(ScreenSizeSignal);
  currentScreen = '';
  
  @ViewChild('sidenav') sidenav!: MatSidenav;

  toggle() {
    this.sidenav.toggle();
    // this.showFiller = !this.showFiller;
    // this.showFiller ? this.sidenav.open() : this.sidenav.close();
  }
  computeSize(size: any) {
    this.currentScreen = size;
  }
}
