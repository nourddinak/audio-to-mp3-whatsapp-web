<div align="center">
  <img src="./assets/logo.svg" width="92" height="92" alt="Audio to MP3 for WhatsApp Web Logo" />

  <h1>Audio to MP3 for WhatsApp Web</h1>

  <p><strong>100% Offline Voice Message &amp; Audio MP3 Downloader Extension</strong></p>

  <p>
    <a href="https://microsoftedge.microsoft.com/addons/detail/npkamaclacnfgkloaicdapndopemlljc"><img src="./assets/badge-edge.svg" alt="Get on Microsoft Edge Add-ons" height="36" /></a>
    <img src="./assets/badge-chrome-soon.svg" alt="Chrome Web Store Coming Soon" height="36" />
    <a href="./privacy.html"><img src="./assets/badge-offline.svg" alt="100% Offline MP3" height="36" /></a>
  </p>

  <p>
    <strong>English</strong> &middot;
    <a href="./i18n/README.es.md">Español</a> &middot;
    <a href="./i18n/README.pt-BR.md">Português (BR)</a> &middot;
    <a href="./i18n/README.ar.md">العربية</a> &middot;
    <a href="./i18n/README.fr.md">Français</a> &middot;
    <a href="./i18n/README.de.md">Deutsch</a> &middot;
    <a href="./i18n/README.hi.md">हिन्दी</a> &middot;
    <a href="./i18n/README.id.md">Indonesia</a> &middot;
    <a href="./i18n/README.tr.md">Türkçe</a> &middot;
    <a href="./i18n/README.ru.md">Русский</a> &middot;
    <a href="./i18n/README.zh-CN.md">简体中文</a> &middot;
    <a href="./i18n/README.ja.md">日本語</a>
  </p>
</div>

---

![Audio to MP3 for WhatsApp Web UI Showcase](./assets/screenshot-overview.png)

## Overview

**Audio to MP3 for WhatsApp Web** converts and downloads WhatsApp Web voice messages (`audio/ogg; codecs=opus`) and audio attachments directly as standard `.mp3` files inside your browser. Every audio decode and MP3 encode runs locally on your machine with **zero cloud uploads, zero analytics, and zero external servers**.

## Official Store Downloads

| Browser Store | Status | Direct Link |
| :--- | :--- | :--- |
| **Microsoft Edge Add-ons** | **Live (`v1.0.0`)** | [Install from Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/npkamaclacnfgkloaicdapndopemlljc) |
| **Google Chrome Web Store** | Pending Store Review | Link will be added here upon publication |
| **Brave / Vivaldi / Opera** | Compatible via Chromium Add-ons | Installable from Microsoft Edge Add-ons or upcoming Chrome Web Store listing |

## Core Capabilities

| Feature | Behavior |
| :--- | :--- |
| **Inline Chat `MP3` Control** | Places a circular monochrome SVG download button inside every WhatsApp Web voice message bar. Supports unplayed voice messages via **muted instant capture** with zero audible playback. |
| **Native Menu Auto-Convert** | Automatically intercepts WhatsApp Web's built-in **Download** menu action (`.ogg`) and saves `.mp3` instead. |
| **Session Audio Vault** | Lists voice messages captured in the active WhatsApp Web tab inside the toolbar popup for single-click or batch **Save All** downloads. |
| **Offline Local File Dropzone** | Drag and drop `.ogg`, `.opus`, `.oga`, `.m4a`, `.aac`, `.wav`, `.webm`, or `.flac` files from your computer onto the popup to batch-convert them offline into `.mp3`. |
| **Selectable CBR Bitrate** | Switch between `128 kbps` (compact voice notes), `192 kbps`, and `320 kbps` constant-bitrate MPEG-1 Layer III output at `48 kHz`. |
| **Interactive (`!`) Popovers** | Click the (`!`) badge above any section or toggle card in the popup for a concise description of that control. |

## Screenshots

| Connected Session Vault & Inline Bubble | Interactive (`!`) Help Popover |
| :---: | :---: |
| ![Inline and Vault View](./assets/screenshot-inline.png) | ![Interactive Info Popover](./assets/screenshot-help.png) |

## Privacy & Security Model

- **Zero Outbound Network Requests**: Audio buffers never leave local browser memory.
- **Least-Privilege Manifest V3 Scope**: Uses only `downloads`, `storage`, and `https://web.whatsapp.com/*` (no browsing-history or `<all_urls>` permissions).
- **Bounded Session Cache**: Enforces an automatic Least-Recently-Used (LRU) cap and releases buffers when the tab closes.

Read the full [Privacy Policy](./PRIVACY.md) and [Security Policy](./SECURITY.md).

## Documentation & AI / LLM Discovery

- **Web Landing Page**: [index.html](./index.html)
- **LLM & AI Technical Specification**: [llm.html](./llm.html) &middot; [llms.txt](./llms.txt) &middot; [llms-full.txt](./llms-full.txt)
- **Troubleshooting & Support**: [SUPPORT.md](./SUPPORT.md)
- **Release History**: [CHANGELOG.md](./CHANGELOG.md)

## Disclaimer

Audio to MP3 for WhatsApp Web is an independent browser extension and is not affiliated with, endorsed, sponsored, or certified by WhatsApp LLC or Meta Platforms, Inc. WhatsApp is a trademark of WhatsApp LLC.
