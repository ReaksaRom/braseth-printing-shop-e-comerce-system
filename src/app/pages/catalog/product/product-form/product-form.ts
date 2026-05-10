import { Component, inject, output, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { FileUploadModule } from 'primeng/fileupload';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ChipModule } from 'primeng/chip';
import { RadioButtonModule } from 'primeng/radiobutton';
import { MessageModule } from 'primeng/message';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TooltipModule } from 'primeng/tooltip';

export interface ProductPayload {
  name: string;
  code: string;
  categoryId: string | null;
  brand: string | null;
  gender: 'WOMEN' | 'MEN' | 'UNISEX';
  price: number;
  sizes: string[];
  colors: string[];
  cargoCompany: string | null;
  coverImageUrl?: string;
  imageUrls?: string[];
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    ButtonModule,
    CardModule,
    DividerModule,
    FileUploadModule,
    ToggleButtonModule,
    ChipModule,
    RadioButtonModule,
    MessageModule,
    FloatLabelModule,
    TooltipModule,
  ],
  templateUrl: './product-form.html',
  styleUrl:    './product-form.scss'
})
export class ProductForm implements OnInit {
  private fb     = inject(FormBuilder);
  private router = inject(Router);

  /** Emits the assembled payload to the parent page */
  create = output<ProductPayload>();
@ViewChildren('thumbInput')
thumbInputs!: QueryList<ElementRef<HTMLInputElement>>;
  // ── Dropdown options ──────────────────────────────────────────────
  categories = [
    { label: 'Clothing',     value: 'clothing'     },
    { label: 'Electronics',  value: 'electronics'  },
    { label: 'Home & Garden',value: 'home-garden'  },
    { label: 'Sports',       value: 'sports'       },
    { label: 'Beauty',       value: 'beauty'       },
    { label: 'Books',        value: 'books'        },
  ];

  genderOptions = [
    { label: 'Women',  value: 'WOMEN'  },
    { label: 'Men',    value: 'MEN'    },
    { label: 'Unisex', value: 'UNISEX' },
  ];

  allSizes  = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  allColors = [
    { hex: '#378ADD', name: 'Blue'   },
    { hex: '#E24B4A', name: 'Red'    },
    { hex: '#1D9E75', name: 'Green'  },
    { hex: '#EF9F27', name: 'Amber'  },
    { hex: '#2C2C2A', name: 'Black'  },
  ];

  cargoCompanies = [
    { label: 'DHL',        value: 'DHL'        },
    { label: 'FedEx',      value: 'FEDEX'      },
    { label: 'UPS',        value: 'UPS'        },
    { label: 'Ninja Van',  value: 'NINJA_VAN'  },
    { label: 'J&T Express',value: 'JT_EXPRESS' },
  ];

  // ── State ─────────────────────────────────────────────────────────
  selectedSizes:  Set<string> = new Set();
  selectedColors: Set<string> = new Set(['#378ADD']);

  coverPreview:  string | null = null;
  thumbPreviews: (string | null)[] = [null, null, null];

  submitted = false;

  // ── Form ──────────────────────────────────────────────────────────
  form: FormGroup = this.fb.group({
    name:         ['', Validators.required],
    code:         [{ value: this.generateCode(), disabled: true }],
    categoryId:   [null],
    brand:        [''],
    gender:       ['WOMEN', Validators.required],
    price:        [null, [Validators.required, Validators.min(0.01)]],
    cargoCompany: [null],
  });

  ngOnInit(): void {}

  // ── Helpers ───────────────────────────────────────────────────────
  generateCode(): string {
    return String(Math.floor(100_000 + Math.random() * 900_000));
  }

  refreshCode(): void {
    this.form.get('code')?.setValue(this.generateCode());
  }

  toggleSize(size: string): void {
    this.selectedSizes.has(size)
      ? this.selectedSizes.delete(size)
      : this.selectedSizes.add(size);
  }

  isSizeActive(size: string): boolean {
    return this.selectedSizes.has(size);
  }

  toggleColor(hex: string): void {
    this.selectedColors.has(hex)
      ? this.selectedColors.delete(hex)
      : this.selectedColors.add(hex);
  }

  isColorActive(hex: string): boolean {
    return this.selectedColors.has(hex);
  }

  // ── Image upload ──────────────────────────────────────────────────
  onCoverSelect(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.coverPreview = URL.createObjectURL(file);
  }

  onThumbSelect(event: Event, index: number): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.thumbPreviews[index] = URL.createObjectURL(file);
  }

  // ── Validation helpers ────────────────────────────────────────────
  isInvalid(path: string): boolean {
    const ctrl = this.form.get(path);
    return !!ctrl && ctrl.invalid && (ctrl.touched || this.submitted);
  }

  // ── Submit ────────────────────────────────────────────────────────
  submit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    const payload: ProductPayload = {
      name:         raw.name,
      code:         raw.code,
      categoryId:   raw.categoryId   ?? null,
      brand:        raw.brand        || null,
      gender:       raw.gender,
      price:        raw.price        ?? 0,
      sizes:        Array.from(this.selectedSizes),
      colors:       Array.from(this.selectedColors),
      cargoCompany: raw.cargoCompany ?? null,
      coverImageUrl: this.coverPreview  ?? undefined,
      imageUrls:    this.thumbPreviews.filter(Boolean) as string[],
    };

    this.create.emit(payload);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
  onClickThumb(idx: number) {
  const input = this.thumbInputs.toArray()[idx];
  input?.nativeElement.click();
}
}