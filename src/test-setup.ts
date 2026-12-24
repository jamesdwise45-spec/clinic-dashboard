import '@testing-library/jest-dom/vitest'

// jsdom may not open <dialog> boxes, so give it the simplest version that does.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true }
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false }
