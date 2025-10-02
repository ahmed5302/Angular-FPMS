import { Component, EventEmitter, Output,  OnInit } from "@angular/core"
import {  FormBuilder,  FormGroup, Validators } from "@angular/forms"
import { AssetType } from "@core/models/investment.model"
import  { InvestmentFormData } from "@core/models/form-data.model"

@Component({
  selector: "app-investment-form",
  templateUrl: "./investment-form.component.html",
  styleUrls: ["./investment-form.component.scss"],
})
export class InvestmentFormComponent implements OnInit {
  @Output() formSubmit = new EventEmitter<InvestmentFormData>()

  investmentForm!: FormGroup
  assetTypes = Object.values(AssetType)
  submitted = false

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm()
  }

  initForm(): void {
    this.investmentForm = this.fb.group({
      assetType: [null, [Validators.required]],
      assetName: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      quantity: [null, [Validators.required, Validators.min(0.000001), Validators.max(1000000)]],
      purchasePrice: [null, [Validators.required, Validators.min(0.01), Validators.max(10000000)]],
      purchaseDate: [null, [Validators.required, this.dateValidator]],
    })
  }

  dateValidator(control: any): { [key: string]: boolean } | null {
    if (!control.value) {
      return null
    }

    const selectedDate = new Date(control.value)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (selectedDate > today) {
      return { futureDate: true }
    }

    const minDate = new Date("1900-01-01")
    if (selectedDate < minDate) {
      return { tooOld: true }
    }

    return null
  }

  get f() {
    return this.investmentForm.controls
  }

  onSubmit(): void {
    this.submitted = true

    if (this.investmentForm.invalid) {
      Object.keys(this.investmentForm.controls).forEach((key) => {
        const control = this.investmentForm.get(key)
        if (control?.invalid) {
          control.markAsTouched()
        }
      })
      return
    }

    this.formSubmit.emit(this.investmentForm.value)
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.investmentForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched || this.submitted))
  }

  getErrorMessage(fieldName: string): string {
    const field = this.investmentForm.get(fieldName)
    if (!field || !field.errors) return ""

    if (field.errors["required"]) return "This field is required"
    if (field.errors["minlength"]) return `Minimum length is ${field.errors["minlength"].requiredLength}`
    if (field.errors["maxlength"]) return `Maximum length is ${field.errors["maxlength"].requiredLength}`
    if (field.errors["min"]) return `Minimum value is ${field.errors["min"].min}`
    if (field.errors["max"]) return `Maximum value is ${field.errors["max"].max}`
    if (field.errors["futureDate"]) return "Date cannot be in the future"
    if (field.errors["tooOld"]) return "Date is too old"

    return "Invalid value"
  }
}
