
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { DOCUMENT, CommonModule } from '@angular/common';

type ModalSize = 'small' | 'medium' | 'large' | 'full';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent implements AfterViewInit, OnChanges {

  private static nextId = 0;

  @ViewChild('dialogElement')
  dialogElement!: ElementRef<HTMLDialogElement>;

  @ViewChild('modalTitle')
  modalTitle?: ElementRef<HTMLElement>;

  @Input() open = false;
  @Input() title = '';
  @Input() description = '';
  @Input() ariaLabel = 'Janela de diálogo';
  @Input() size: ModalSize = 'medium';
  @Input() showCloseButton = true;
  @Input() closeOnBackdrop = true;
  @Input() closeOnEscape = true;

  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  readonly titleId = `modal-title-${ModalComponent.nextId++}`;
  readonly descriptionId = `modal-description-${ModalComponent.nextId++}`;

  private viewInitialized = false;
  private previousActiveElement: HTMLElement | null = null;

  constructor(
    @Inject(DOCUMENT) private document: Document
  ) { }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    this.syncDialogState();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.viewInitialized) {
      this.syncDialogState();
    }
  }

  private syncDialogState(): void {
    const dialog = this.dialogElement.nativeElement;

    if (this.open && !dialog.open) {
      this.openDialog();
      return;
    }

    if (!this.open && dialog.open) {
      dialog.close();
    }
  }

  private openDialog(): void {
    const dialog = this.dialogElement.nativeElement;

    this.previousActiveElement =
      this.document.activeElement instanceof HTMLElement
        ? this.document.activeElement
        : null;

    dialog.showModal();

    this.modalTitle?.nativeElement.focus();
  }

  requestClose(): void {
    const dialog = this.dialogElement.nativeElement;

    if (dialog.open) {
      dialog.close();
    }
  }

  onDialogClosed(): void {
    if (this.open) {
      this.open = false;
      this.openChange.emit(false);
      this.closed.emit();
    }

    this.previousActiveElement?.focus();
    this.previousActiveElement = null;
  }

  onDialogClick(event: MouseEvent): void {
    if (
      this.closeOnBackdrop &&
      event.target === this.dialogElement.nativeElement
    ) {
      this.requestClose();
    }
  }

  onDialogCancel(event: Event): void {
    event.preventDefault();

    if (this.closeOnEscape) {
      this.requestClose();
    }
  }
}