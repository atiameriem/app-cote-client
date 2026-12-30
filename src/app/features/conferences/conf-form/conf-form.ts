import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';

// validateur personnalisé : refuse un texte fait uniquement d'espaces
function val(control: AbstractControl): ValidationErrors | null {
  return control.value && !control.value.trim() ? { vide: true } : null;
}

@Component({
  selector: 'app-conf-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conf-form.html',
  styleUrl: './conf-form.css',
})
export class ConfForm {
  private fb = inject(FormBuilder);
  private confService = inject(ConfServices);
  private router = inject(Router);

  conform = this.fb.nonNullable.group({
    titre: ['', [Validators.required, val]],
    description: ['', Validators.required],
    date: ['', Validators.required],
    lieu: ['', Validators.required],
    prix: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['images/event.png'],
    nbPlaces: [1, [Validators.required, Validators.min(1)]],
    category: ['seminaire', Validators.required],
  });

  onSubmit() {
    if (this.conform.invalid) {
      this.conform.markAllAsTouched();
      return;
    }
    const conf = { ...this.conform.getRawValue(), nbLikes: 0 } as Conference;
    this.confService.addConference(conf)
      .subscribe(() => this.router.navigate(['/conferences']));
  }
}
