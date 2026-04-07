export const selectors = {
  authCheck: "text=Dashboard",
  loginForm: "form",
  composerLink: "a:has-text('Create'),button:has-text('Create')",
  composerTextArea: "textarea, [contenteditable='true']",
  tagInput: "input[placeholder*='Tag'], input[placeholder*='Label']",
  draftButton: "button:has-text('Save draft'), button:has-text('Draft')",
  scheduleButton: "button:has-text('Schedule')",
  dateInput: "input[type='date']",
  timeInput: "input[type='time']",
  confirmScheduleButton: "button:has-text('Confirm'), button:has-text('Schedule post')",
  scheduledListItem: "[data-testid='scheduled-post'], .scheduled-post-item",
  queueSlot: "[data-testid='queue-slot'], .queue-slot",
  analyticsCard: "[data-testid='analytics-card'], .analytics-card"
};
