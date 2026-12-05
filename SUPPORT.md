# Support & Troubleshooting

## Quick Troubleshooting

| Symptom | Resolution |
| :--- | :--- |
| Popup displays `Reload WhatsApp tab` | If `web.whatsapp.com` was already open before installing the extension, press `F5` / `Ctrl+R` once on that tab so the Manifest V3 content hooks initialize. |
| Inline button does not appear on a chat bubble | Open the extension popup and verify the **Inline** toggle is enabled. Note that video messages are intentionally excluded; only voice notes and audio attachments receive the MP3 control. |
| Unplayed large audio attachment times out | If a large audio attachment (`>15 MB`) is on a slow connection, click WhatsApp's download icon first to let it finish fetching, then click the inline MP3 button. |
| Converting existing `.ogg` files on disk | Click the extension icon in the browser toolbar and drag `.ogg`, `.opus`, `.m4a`, or `.wav` files directly onto the `.ogg / .opus -> .mp3` dropzone. |

## Filing Issues

Use the [Bug Report](./.github/ISSUE_TEMPLATE/bug_report.yml) or [Feature Request](./.github/ISSUE_TEMPLATE/feature_request.yml) templates in the Issues tab.
