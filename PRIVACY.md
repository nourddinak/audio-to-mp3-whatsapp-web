# Privacy Policy

**Effective Date:** December 5, 2026

**Audio to MP3 for WhatsApp Web** runs 100% locally inside your web browser.

- **Zero Data Collection**: No voice notes, audio attachments, chat messages, sender names, contacts, or analytics ever leave your device.
- **Offline Processing**: Audio decoding (`Web Audio API`) and MP3 encoding run strictly in local browser memory and write directly to disk via the browser's `downloads` API.
- **Minimal Scoped Permissions**: Uses `downloads` (to save `.mp3` files), `storage` (to store local bitrate/toggle preferences), and `https://web.whatsapp.com/*` (to render inline controls on WhatsApp Web).
- **Bounded Memory**: Temporary audio buffers are capped by an automatic Least-Recently-Used (LRU) limit and cleared when the tab closes.

Independent browser extension; not affiliated with, endorsed, or sponsored by WhatsApp LLC or Meta Platforms, Inc.
