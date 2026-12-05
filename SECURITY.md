# Security Policy

## Architecture Guarantees

- **Zero Outbound Network Surface**: The extension initiates zero HTTP, WebSocket, or beacon requests.
- **No Remote Code**: All scripts are statically bundled inside the signed store package; `eval()` and external scripts are never used.
- **Strict Permission Boundary**: Host access is restricted exclusively to `https://web.whatsapp.com/*`.

## Reporting a Vulnerability

If you discover a security issue, please open a minimal advisory report via GitHub Security Advisories on this repository rather than posting exploit details in a public issue. Do not include private chat logs or personal identifiers in any report.
