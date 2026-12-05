// Helper functions for pages to trigger contact / actions managed by portfolio

export const OPEN_CONTACT_EVENT = "portfolio:open-contact";
export const OPEN_WORKS_EVENT = "portfolio:open-works";

export function openContactModal() {
  if (typeof window !== "undefined") {
    window.location.href = "mailto:difvoerza@gmail.com";
  }
}

export function openWorksModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_WORKS_EVENT));
  }
}
