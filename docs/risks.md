# Risks

- Undocumented internal request drift can break network-first reads.
- Selector drift may break composer, tags, and scheduling actions.
- Login and 2FA interruptions can block unattended runs.
- Queue ambiguity can create wrong slot selection.
- Tag verification may produce false positives when UI rendering lags.
- Analytics fields can change or appear inconsistently.
