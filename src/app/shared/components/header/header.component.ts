import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { TranslationService } from '../../../core/services/translation.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [TranslateModule, CommonModule],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {
    currentLang: string;

    constructor(private translationService: TranslationService) {
        this.currentLang = this.translationService.getCurrentLang();
        // Subscribe to language changes to update the UI
        this.translationService.currentLang$.subscribe(lang => this.currentLang = lang);
    }

    switchLang(lang: string) {
        this.translationService.setLang(lang);
    }
}
