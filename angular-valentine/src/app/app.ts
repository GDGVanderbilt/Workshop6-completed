import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

declare const confetti: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Constants
  readonly GROWTH_FACTOR_PER_CLICK = 1.4; // The multiplier per click
  readonly FONT_GROWTH_PER_CLICK = this.GROWTH_FACTOR_PER_CLICK - 0.02;
  readonly MAX_NO_CLICKS = 6;

  readonly IMAGE_PATHS = [
    '/images/image1.gif',
    '/images/image2.gif',
    '/images/image3.gif',
    '/images/lebron-crying.gif',
    '/images/image5.gif',
    '/images/image6.gif',
    '/images/diermeier.gif',
    '/images/lebron.gif',
  ];

  readonly ALT_TEXTS = [
    'Cute kitten with flowers',
    'Sad kitten looking up',
    'Kitten begging',
    'Lebron crying',
    'Crying kitten',
    'Devastated kitten',
    'Diermeier crying',
    'Lebron happy',
  ];

  readonly NO_BUTTON_MESSAGES = [

  ];

  // These are our signals. They are like state variables that can be updated.

  finalState = signal(false);

  // TODO
  get currentImageSrc() {
    return ""
  }

  // TODO
  get currentAltText() {
    return ""
  }

  // TODO
  get currentQuestionText() {
    return ""
  }

  // TODO
  get noButtonText() {
    return ""
  }

  handleNoClick() {
    // TODO
  }

  handleYesClick() {
    // TODO
  }

  // This method will trigger confetti on click of the 'yes' button.
  private triggerConfetti() {
    const heart = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    });

    const defaults = {
      spread: 360,
      ticks: 100,
      gravity: 0,
      decay: 0.94,
      startVelocity: 20,
      shapes: [heart],
      colors: ['#ff69b4', '#ff1493', '#ff6b81', '#e84393']
    };

    confetti({ ...defaults, particleCount: 50, scalar: 2 });
    confetti({ ...defaults, particleCount: 25, scalar: 3 });
    confetti({ ...defaults, particleCount: 10, scalar: 4 });
  }
}

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

declare const confetti: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Constants
  readonly GROWTH_FACTOR_PER_CLICK = 1.4; // The multiplier per click
  readonly FONT_GROWTH_PER_CLICK = this.GROWTH_FACTOR_PER_CLICK - 0.02;
  readonly MAX_NO_CLICKS = 6;

  readonly IMAGE_PATHS = [
    '/images/image1.gif',
    '/images/image2.gif',
    '/images/image3.gif',
    '/images/lebron-crying.gif',
    '/images/image5.gif',
    '/images/image6.gif',
    '/images/diermeier.gif',
    '/images/lebron.gif',
  ];

  readonly ALT_TEXTS = [
    'Cute kitten with flowers',
    'Sad kitten looking up',
    'Kitten begging',
    'Lebron crying',
    'Crying kitten',
    'Devastated kitten',
    'Diermeier crying',
    'Lebron happy',
  ];

  readonly NO_BUTTON_MESSAGES = [
    'No',
    'Are you sure?',
    'Bro please don\'t click no again :(',
    "Don't do this to me :(",
    "You're breaking my heart",
    "I'm gonna cry...",
    "Diermeier is disappointed in you"
  ];

  // These are our signals. They are like state variables that can be updated.
  noClickCount = signal(0);
  yesButtonHeight = signal(48);
  yesButtonWidth = signal(80);
  yesButtonFontSize = signal(20);
  finalState = signal(false);

  // Computed/Derived state (simplified for this use case)
  get currentImageSrc() {
    return this.finalState()
      ? this.IMAGE_PATHS[this.IMAGE_PATHS.length - 1]
      : this.IMAGE_PATHS[this.noClickCount()];
  }

  get currentAltText() {
    return this.finalState()
      ? this.ALT_TEXTS[this.ALT_TEXTS.length - 1]
      : this.ALT_TEXTS[this.noClickCount()];
  }

  get currentQuestionText() {
    return ""
  }

  // TODO
  get noButtonText() {
    return ""
  }

  handleNoClick() {
    // TODO
  }

  handleYesClick() {
    // TODO
  }

  // This method will trigger confetti on click of the 'yes' button.
  private triggerConfetti() {
    const heart = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    });

    const defaults = {
      spread: 360,
      ticks: 100,
      gravity: 0,
      decay: 0.94,
      startVelocity: 20,
      shapes: [heart],
      colors: ['#ff69b4', '#ff1493', '#ff6b81', '#e84393']
    };

    confetti({ ...defaults, particleCount: 50, scalar: 2 });
    confetti({ ...defaults, particleCount: 25, scalar: 3 });
    confetti({ ...defaults, particleCount: 10, scalar: 4 });
  }
}
