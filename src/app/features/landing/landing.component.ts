import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TranslationService } from '../../core/services/translation.service';

interface CodeType {
    CodeTypeCode: string;
    NameAr: string;
    NameEn: string;
    DescriptionAr: string;
    DescriptionEn: string;
    IsActive: boolean;
    CreatedBy: string;
}

@Component({
    selector: 'app-landing',
    standalone: true,
    imports: [CommonModule, FormsModule, TranslateModule],
    templateUrl: './landing.component.html',
    styleUrls: ['./landing.component.css']
})
export class LandingComponent {
    codeType: CodeType = {
        CodeTypeCode: '',
        NameAr: '',
        NameEn: '',
        DescriptionAr: '',
        DescriptionEn: '',
        IsActive: true,
        CreatedBy: ''
    };

    generatedCodes: CodeType[] = [];
    showSuccessMessage = false;

    constructor(public translationService: TranslationService) { }

    get currentLang(): string {
        return this.translationService.getCurrentLang();
    }

    generateCode(): void {
        if (this.validateForm()) {
            // Add to the list of generated codes
            this.generatedCodes.push({ ...this.codeType });

            // Show success message
            this.showSuccessMessage = true;
            setTimeout(() => {
                this.showSuccessMessage = false;
            }, 3000);

            // Reset form
            this.resetForm();
        }
    }

    validateForm(): boolean {
        return !!(
            this.codeType.CodeTypeCode &&
            this.codeType.NameAr &&
            this.codeType.NameEn &&
            this.codeType.CreatedBy
        );
    }

    resetForm(): void {
        this.codeType = {
            CodeTypeCode: '',
            NameAr: '',
            NameEn: '',
            DescriptionAr: '',
            DescriptionEn: '',
            IsActive: true,
            CreatedBy: ''
        };
    }

    deleteCode(index: number): void {
        this.generatedCodes.splice(index, 1);
    }

    exportToSQL(): void {
        let sql = 'CREATE TABLE CodeType (\n';
        sql += '    Id INT IDENTITY PRIMARY KEY,\n';
        sql += '    CodeTypeCode VARCHAR(30) NOT NULL UNIQUE,\n';
        sql += '    NameAr NVARCHAR(150) NOT NULL,\n';
        sql += '    NameEn NVARCHAR(150) NOT NULL,\n';
        sql += '    DescriptionAr NVARCHAR(300),\n';
        sql += '    DescriptionEn NVARCHAR(300),\n';
        sql += '    IsActive BIT DEFAULT 1,\n';
        sql += '    CreatedAt DATETIME DEFAULT GETDATE(),\n';
        sql += '    CreatedBy NVARCHAR(100),\n';
        sql += '    ApprovedAt DATETIME NULL,\n';
        sql += '    ApprovedBy NVARCHAR(100)\n';
        sql += ');\n\n';

        if (this.generatedCodes.length > 0) {
            this.generatedCodes.forEach(code => {
                sql += `INSERT INTO CodeType (CodeTypeCode, NameAr, NameEn, DescriptionAr, DescriptionEn, IsActive, CreatedBy) VALUES (\n`;
                sql += `    '${code.CodeTypeCode}',\n`;
                sql += `    N'${code.NameAr}',\n`;
                sql += `    N'${code.NameEn}',\n`;
                sql += `    N'${code.DescriptionAr || ''}',\n`;
                sql += `    N'${code.DescriptionEn || ''}',\n`;
                sql += `    ${code.IsActive ? 1 : 0},\n`;
                sql += `    N'${code.CreatedBy}'\n`;
                sql += `);\n\n`;
            });
        }

        // Download SQL file
        const blob = new Blob([sql], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'CodeType.sql';
        link.click();
        window.URL.revokeObjectURL(url);
    }
}
