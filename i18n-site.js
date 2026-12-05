const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    badge: '100% Offline Browser Extension',
    h1: 'Audio to MP3 for WhatsApp Web',
    sub: 'Download WhatsApp Web voice notes and audio attachments directly as standard MP3 files. Local 48 kHz decoding, selectable 128k/192k/320k bitrates, zero uploads.',
    edgeCta: 'Get on Microsoft Edge Add-ons',
    chromeCta: 'Chrome Web Store (Soon)',
    featHeading: 'Engineered for Speed and Privacy',
    featSub: 'Three capture workflows operating entirely in local browser memory.',
    f1Title: 'Inline Chat Control',
    f1Body: 'Adds a monochrome MP3 download icon inside every voice note bar on WhatsApp Web, including muted instant capture for unplayed clips.',
    f2Title: 'Menu Auto-Conversion',
    f2Body: 'Intercepts native WhatsApp .ogg / Opus downloads and converts them straight into clean .mp3 files automatically.',
    f3Title: 'Local File Dropzone',
    f3Body: 'Drag and drop existing .ogg, .opus, .m4a, .aac, .wav, or .webm files into the toolbar popup for instant offline MP3 conversion.',
    f4Title: 'Session Audio Vault',
    f4Body: 'Lists voice notes captured in the active tab for single-click or batch Save All downloads.',
    f5Title: '128k / 192k / 320k CBR',
    f5Body: 'Select compact 128 kbps encoding for voice notes or up to 320 kbps constant bitrate for music attachments.',
    f6Title: 'Zero Data Collection',
    f6Body: 'No external servers, no telemetry, no analytics SDKs. Audio buffers never leave your machine.'
  },
  es: {
    dir: 'ltr',
    badge: 'Extensión 100% sin conexión',
    h1: 'Audio a MP3 para WhatsApp Web',
    sub: 'Descarga notas de voz y archivos de audio de WhatsApp Web directamente como MP3. Decodificación local a 48 kHz, tasas de 128k/192k/320k y cero subidas.',
    edgeCta: 'Instalar en Microsoft Edge',
    chromeCta: 'Chrome Web Store (Pronto)',
    featHeading: 'Diseñado para velocidad y privacidad',
    featSub: 'Tres modos de captura ejecutados íntegramente en la memoria local del navegador.',
    f1Title: 'Botón integrado en el chat',
    f1Body: 'Añade un icono monocromático de descarga MP3 dentro de cada nota de voz, incluso sin reproducirla en voz alta.',
    f2Title: 'Conversión automática del menú',
    f2Body: 'Intercepta las descargas nativas .ogg / Opus de WhatsApp y las guarda directamente en formato .mp3.',
    f3Title: 'Convertidor de archivos locales',
    f3Body: 'Arrastra archivos .ogg, .opus, .m4a, .wav o .webm al panel para convertirlos a MP3 sin conexión.',
    f4Title: 'Historial de la sesión',
    f4Body: 'Muestra los audios capturados en la pestaña activa para descargarlos individualmente o en lote.',
    f5Title: 'Calidad 128k / 192k / 320k',
    f5Body: 'Elige 128 kbps para mensajes de voz compactos o hasta 320 kbps para música.',
    f6Title: 'Cero recolección de datos',
    f6Body: 'Sin servidores externos ni telemetría. Tus notas de voz nunca salen de tu dispositivo.'
  },
  'pt-BR': {
    dir: 'ltr',
    badge: 'Extensão 100% Offline',
    h1: 'Áudio para MP3 no WhatsApp Web',
    sub: 'Baixe mensagens de voz e áudios do WhatsApp Web diretamente em MP3. Decodificação local em 48 kHz, taxas de 128k/192k/320k e zero envio para servidores.',
    edgeCta: 'Obter no Microsoft Edge',
    chromeCta: 'Chrome Web Store (Em breve)',
    featHeading: 'Velocidade e Privacidade Local',
    featSub: 'Três fluxos de captura operando inteiramente na memória do navegador.',
    f1Title: 'Botão direto nas mensagens',
    f1Body: 'Adiciona um ícone discreto para salvar MP3 dentro de cada áudio no WhatsApp Web, mesmo sem ouvir antes.',
    f2Title: 'Conversão automática do menu',
    f2Body: 'Converte automaticamente downloads .ogg / Opus nativos do WhatsApp em arquivos .mp3.',
    f3Title: 'Conversor de arquivos locais',
    f3Body: 'Arraste arquivos .ogg, .opus, .m4a ou .wav do computador para converter offline em MP3.',
    f4Title: 'Lista de áudios da sessão',
    f4Body: 'Acesse todos os áudios capturados na aba atual com download individual ou em lote.',
    f5Title: 'Bitrate 128k / 192k / 320k',
    f5Body: 'Escolha 128 kbps para voz ou até 320 kbps para arquivos musicais.',
    f6Title: 'Zero coleta de dados',
    f6Body: 'Sem servidores externos, sem rastreamento e sem telemetria.'
  },
  ar: {
    dir: 'rtl',
    badge: 'إضافة متصفح تعمل محلياً 100%',
    h1: 'تحويل صوتيات واتساب ويب إلى MP3',
    sub: 'حمّل الرسائل الصوتية والمقاطع الصوتية من واتساب ويب بصيغة MP3 مباشرة داخل متصفحك بدون رفع أي ملفات لأي خادم خارجي.',
    edgeCta: 'التثبيت من متجر Microsoft Edge',
    chromeCta: 'متجر Chrome (قريباً)',
    featHeading: 'سرعة فائقة وخصوصية تامة',
    featSub: 'ثلاث طرق للتحميل والتحويل تعمل بالكامل داخل ذاكرة جهازك.',
    f1Title: 'زر تحميل داخل المحادثة',
    f1Body: 'يضيف أيقونة تحميل MP3 أنيقة داخل كل رسالة صوتية مع دعم الالتقاط الصامت بدون تشغيل الصوت.',
    f2Title: 'تحويل تلقائي لتنزيلات القائمة',
    f2Body: 'يحوّل ملفات .ogg الأصلية تلقائياً إلى .mp3 عند استخدام خيار التنزيل المدمج في واتساب.',
    f3Title: 'محوّل الملفات المحلية',
    f3Body: 'اسحب ملفات .ogg أو .opus أو .m4a أو .wav من جهازك لتحويلها فوراً بدون إنترنت.',
    f4Title: 'قائمة صوتيات الجلسة',
    f4Body: 'يعرض جميع المقاطع الملتقطة في الجلسة الحالية لحفظها فردياً أو دفعة واحدة.',
    f5Title: 'جودة 128k / 192k / 320k',
    f5Body: 'اختر معدل البت المناسب للرسائل الصوتية أو المقاطع الموسيقية عالية الدقة.',
    f6Title: 'عدم جمع أي بيانات',
    f6Body: 'لا خوادم خارجية ولا تتبع؛ تبقى جميع ملفاتك الصوتية على جهازك فقط.'
  },
  fr: {
    dir: 'ltr',
    badge: 'Extension 100 % hors ligne',
    h1: 'Audio en MP3 pour WhatsApp Web',
    sub: 'Téléchargez les messages vocaux et fichiers audio WhatsApp Web directement au format MP3 dans votre navigateur, sans serveur externe.',
    edgeCta: 'Obtenir sur Microsoft Edge',
    chromeCta: 'Chrome Web Store (Bientôt)',
    featHeading: 'Conçu pour la rapidité et la confidentialité',
    featSub: 'Trois modes de capture exécutés localement dans le navigateur.',
    f1Title: 'Bouton intégré au chat',
    f1Body: 'Ajoute une icône monochrome MP3 directement sur chaque message vocal WhatsApp Web.',
    f2Title: 'Conversion automatique du menu',
    f2Body: 'Convertit automatiquement les téléchargements natifs .ogg / Opus en fichiers .mp3.',
    f3Title: 'Convertisseur local glisser-déposer',
    f3Body: 'Glissez vos fichiers .ogg, .opus, .m4a ou .wav pour les convertir hors ligne en MP3.',
    f4Title: 'Audio de la session',
    f4Body: 'Retrouvez tous les vocaux capturés dans l’onglet actif et téléchargez-les en un clic.',
    f5Title: 'Débit 128k / 192k / 320k',
    f5Body: 'Sélectionnez 128 kbps pour la voix ou jusqu’à 320 kbps pour la musique.',
    f6Title: 'Aucune collecte de données',
    f6Body: 'Aucun serveur tiers, aucune télémétrie. Vos audios restent sur votre appareil.'
  },
  de: {
    dir: 'ltr',
    badge: '100 % Offline-Browsererweiterung',
    h1: 'Audio zu MP3 für WhatsApp Web',
    sub: 'Laden Sie WhatsApp Web Sprachnachrichten und Audiodateien direkt als MP3 herunter — komplett lokal im Browser ohne externe Server.',
    edgeCta: 'Für Microsoft Edge laden',
    chromeCta: 'Chrome Web Store (Demnächst)',
    featHeading: 'Schnell, minimalistisch und privat',
    featSub: 'Drei Erfassungswege direkt im lokalen Arbeitsspeicher.',
    f1Title: 'Direkt-Button im Chat',
    f1Body: 'Fügt jeder Sprachnachricht in WhatsApp Web ein dezentes MP3-Download-Symbol hinzu.',
    f2Title: 'Automatische Menü-Konvertierung',
    f2Body: 'Wandelt native .ogg / Opus Downloads aus dem WhatsApp-Menü direkt in .mp3 um.',
    f3Title: 'Lokaler Datei-Konverter',
    f3Body: 'Ziehen Sie lokale .ogg-, .opus-, .m4a- oder .wav-Dateien per Drag & Drop ins Popup.',
    f4Title: 'Sitzungs-Audioliste',
    f4Body: 'Alle erfassten Sprachnotizen einzeln oder gesammelt als MP3 speichern.',
    f5Title: '128k / 192k / 320k Bitrate',
    f5Body: 'Wählen Sie zwischen kompakten 128 kbps für Sprache oder bis zu 320 kbps.',
    f6Title: 'Keine Datenerfassung',
    f6Body: 'Keine Cloud-Uploads, keine Tracker, keine Telemetrie.'
  },
  hi: {
    dir: 'ltr',
    badge: '100% ऑफ़लाइन ब्राउज़र एक्सटेंशन',
    h1: 'WhatsApp Web के लिए ऑडियो से MP3',
    sub: 'WhatsApp Web के वॉयस नोट्स और ऑडियो फ़ाइलों को सीधे अपने ब्राउज़र में MP3 के रूप में डाउनलोड करें — बिना किसी बाहरी सर्वर के।',
    edgeCta: 'Microsoft Edge से इंस्टॉल करें',
    chromeCta: 'Chrome Web Store (जल्द आ रहा है)',
    featHeading: 'तेज़ गति और पूर्ण गोपनीयता',
    featSub: 'तीनों डाउनलोड मोड पूरी तरह आपके डिवाइस की लोकल मेमोरी में काम करते हैं।',
    f1Title: 'चैट में इनलाइन बटन',
    f1Body: 'हर वॉयस मैसेज के अंदर सीधे एक-क्लिक MP3 डाउनलोड आइकन जोड़ता है।',
    f2Title: 'मेनू ऑटो-कन्वर्ज़न',
    f2Body: 'WhatsApp के डाउनलोड विकल्प (.ogg) को अपने-आप .mp3 में बदलकर सेव करता है।',
    f3Title: 'लोकल फ़ाइल कन्वर्टर',
    f3Body: 'अपने कंप्यूटर की .ogg, .opus, .m4a या .wav फ़ाइलों को ऑफ़लाइन MP3 में बदलें।',
    f4Title: 'सेशन ऑडियो सूची',
    f4Body: 'कैप्चर किए गए सभी वॉयस नोट्स को एक साथ या अलग-अलग MP3 में सेव करें।',
    f5Title: '128k / 192k / 320k बिटरेट',
    f5Body: 'आवाज़ के लिए 128 kbps या संगीत के लिए 320 kbps चुनें।',
    f6Title: 'शून्य डेटा संग्रह',
    f6Body: 'कोई बाहरी सर्वर या ट्रैकिंग नहीं — आपका ऑडियो आपके डिवाइस पर ही रहता है।'
  },
  id: {
    dir: 'ltr',
    badge: 'Ekstensi Browser 100% Offline',
    h1: 'Audio ke MP3 untuk WhatsApp Web',
    sub: 'Unduh pesan suara dan lampiran audio WhatsApp Web langsung sebagai file MP3 secara lokal di browser tanpa server eksternal.',
    edgeCta: 'Pasang di Microsoft Edge',
    chromeCta: 'Chrome Web Store (Segera)',
    featHeading: 'Cepat, Ringan, dan Privat',
    featSub: 'Tiga metode unduhan berjalan sepenuhnya di memori lokal perangkat Anda.',
    f1Title: 'Tombol Langsung di Chat',
    f1Body: 'Menambahkan ikon unduh MP3 minimalis di setiap pesan suara WhatsApp Web.',
    f2Title: 'Konversi Menu Otomatis',
    f2Body: 'Mengubah unduhan .ogg bawaan WhatsApp langsung menjadi file .mp3 secara otomatis.',
    f3Title: 'Konverter File Lokal',
    f3Body: 'Seret file .ogg, .opus, .m4a, atau .wav dari komputer untuk dikonversi offline ke MP3.',
    f4Title: 'Daftar Audio Sesi',
    f4Body: 'Simpan satu per satu atau semua pesan suara yang tertangkap dalam satu klik.',
    f5Title: 'Bitrate 128k / 192k / 320k',
    f5Body: 'Pilih 128 kbps untuk pesan suara atau hingga 320 kbps untuk musik.',
    f6Title: 'Tanpa Pengumpulan Data',
    f6Body: 'Tanpa unggahan cloud, tanpa analitik, tanpa pelacakan.'
  },
  tr: {
    dir: 'ltr',
    badge: '%100 Çevrimdışı Tarayıcı Uzantısı',
    h1: 'WhatsApp Web için Ses MP3 İndirici',
    sub: 'WhatsApp Web sesli mesajlarını ve ses dosyalarını harici sunucu olmadan doğrudan tarayıcınızda MP3 olarak indirin.',
    edgeCta: 'Microsoft Edge Eklentilerinden İndir',
    chromeCta: 'Chrome Web Mağazası (Yakında)',
    featHeading: 'Hız ve Gizlilik Odaklı',
    featSub: 'Tamamı yerel tarayıcı belleğinde çalışan üç farklı yakalama modu.',
    f1Title: 'Sohbet İçi MP3 Düğmesi',
    f1Body: 'Her sesli mesaj çubuğuna tek tıkla sessiz yakalama destekli MP3 simgesi ekler.',
    f2Title: 'Otomatik Menü Dönüştürme',
    f2Body: 'WhatsApp menüsünden yapılan .ogg indirmelerini otomatik olarak .mp3 biçimine çevirir.',
    f3Title: 'Yerel Dosya Dönüştürücü',
    f3Body: 'Bilgisayarınızdaki .ogg, .opus, .m4a veya .wav dosyalarını sürükleyip MP3 yapın.',
    f4Title: 'Oturum Ses Listesi',
    f4Body: 'Yakalanan tüm sesli notları tek tek veya topluca MP3 olarak kaydedin.',
    f5Title: '128k / 192k / 320k Bit Hızı',
    f5Body: 'Sesli notlar için 128 kbps veya müzik için 320 kbps seçin.',
    f6Title: 'Sıfır Veri Toplama',
    f6Body: 'Sunucu yüklemesi veya izleme yoktur; tüm veriler cihazınızda kalır.'
  },
  ru: {
    dir: 'ltr',
    badge: '100% офлайн-расширение браузера',
    h1: 'Аудио в MP3 для WhatsApp Web',
    sub: 'Скачивайте голосовые сообщения и аудиофайлы из WhatsApp Web напрямую в формате MP3 локально в браузере без внешних серверов.',
    edgeCta: 'Установить для Microsoft Edge',
    chromeCta: 'Chrome Web Store (Скоро)',
    featHeading: 'Скорость и полная конфиденциальность',
    featSub: 'Три способа сохранения аудио полностью в локальной памяти устройства.',
    f1Title: 'Кнопка прямо в чате',
    f1Body: 'Добавляет минималистичную иконку MP3 в каждое голосовое сообщение WhatsApp Web.',
    f2Title: 'Автоконвертация меню',
    f2Body: 'Автоматически преобразует штатные загрузки .ogg / Opus в файлы .mp3.',
    f3Title: 'Конвертер локальных файлов',
    f3Body: 'Перетащите файлы .ogg, .opus, .m4a или .wav с компьютера для офлайн-конвертации в MP3.',
    f4Title: 'Список аудио сессии',
    f4Body: 'Сохраняйте перехваченные голосовые сообщения по одному или все сразу.',
    f5Title: 'Битрейт 128k / 192k / 320k',
    f5Body: 'Выберите 128 кбит/с для голоса или до 320 кбит/с для музыки.',
    f6Title: 'Нулевой сбор данных',
    f6Body: 'Никаких облачных загрузок, аналитики и телеметрии.'
  },
  'zh-CN': {
    dir: 'ltr',
    badge: '100% 离线浏览器扩展',
    h1: 'WhatsApp Web 语音转 MP3 下载器',
    sub: '在浏览器本地将 WhatsApp Web 语音消息和音频附件直接下载为标准 MP3 文件，无需上传至任何外部服务器。',
    edgeCta: '从 Microsoft Edge 外接程序获取',
    chromeCta: 'Chrome 应用商店（即将推出）',
    featHeading: '极速编码与本地隐私保护',
    featSub: '三种音频获取方式均完全在浏览器本地内存中运行。',
    f1Title: '聊天内嵌下载按钮',
    f1Body: '在每条 WhatsApp Web 语音消息旁添加极简黑白 MP3 下载图标，支持未播放语音静音提取。',
    f2Title: '原生菜单自动转换',
    f2Body: '自动拦截 WhatsApp 原生菜单下载的 .ogg 语音并直接保存为 .mp3 文件。',
    f3Title: '本地音频拖拽转换',
    f3Body: '将电脑上的 .ogg、.opus、.m4a 或 .wav 文件拖入弹窗即可离线转换为 MP3。',
    f4Title: '会话音频列表',
    f4Body: '汇总当前标签页捕获的语音消息，支持单个保存或一键全部保存。',
    f5Title: '128k / 192k / 320k 码率',
    f5Body: '支持语音常用的 128 kbps 以及高保真音乐所需的 192/320 kbps 恒定码率。',
    f6Title: '零数据收集',
    f6Body: '无外部网络请求、无追踪器、无遥测，音频始终留在您的设备中。'
  },
  ja: {
    dir: 'ltr',
    badge: '100% オフライン・ブラウザ拡張機能',
    h1: 'WhatsApp Web 音声 MP3 ダウンローダー',
    sub: 'WhatsApp Web のボイスメッセージや音声ファイルを、外部サーバーへ送信せずブラウザ内で直接 MP3 として保存します。',
    edgeCta: 'Microsoft Edge アドオンで入手',
    chromeCta: 'Chrome ウェブストア (近日公開)',
    featHeading: '高速ローカル変換とプライバシー設計',
    featSub: 'すべての処理がデバイスのローカルメモリ内で完結します。',
    f1Title: 'チャット内 MP3 ボタン',
    f1Body: '各ボイスメッセージにモノクロの MP3 保存アイコンを追加。未再生の音声も無音で即座に取得可能。',
    f2Title: 'メニューダウンロード自動変換',
    f2Body: 'WhatsApp 標準メニューからの .ogg 保存を自動的に .mp3 へ変換します。',
    f3Title: 'ローカルファイル変換',
    f3Body: 'PC 内の .ogg / .opus / .m4a / .wav をドラッグ＆ドロップしてオフラインで MP3 化。',
    f4Title: 'セッション音声リスト',
    f4Body: 'タブ内で検出した音声を一覧表示し、個別または一括で MP3 保存できます。',
    f5Title: '128k / 192k / 320k ビットレート',
    f5Body: '音声向けの 128 kbps から音楽向けの 320 kbps まで選択可能。',
    f6Title: 'データ収集ゼロ',
    f6Body: '外部通信・解析・テレメトリは一切ありません。'
  }
};

function applyLanguage(langCode) {
  const code = TRANSLATIONS[langCode] ? langCode : 'en';
  const dict = TRANSLATIONS[code];
  document.documentElement.lang = code;
  document.documentElement.dir = dict.dir;

  const nodes = document.querySelectorAll('[data-i18n]');
  for (const el of nodes) {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  }

  const select = document.getElementById('langSelect');
  if (select && select.value !== code) {
    select.value = code;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('langSelect');
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  const navLang = navigator.language || 'en';
  const matchedNav =
    TRANSLATIONS[navLang] ? navLang :
    navLang.startsWith('pt') ? 'pt-BR' :
    navLang.startsWith('zh') ? 'zh-CN' :
    TRANSLATIONS[navLang.slice(0, 2)] ? navLang.slice(0, 2) : 'en';

  const initial = urlLang && TRANSLATIONS[urlLang] ? urlLang : matchedNav;
  applyLanguage(initial);

  if (select) {
    select.addEventListener('change', () => {
      const next = select.value;
      applyLanguage(next);
      const nextUrl = new URL(window.location.href);
      if (next === 'en') {
        nextUrl.searchParams.delete('lang');
      } else {
        nextUrl.searchParams.set('lang', next);
      }
      window.history.replaceState({}, '', nextUrl);
    });
  }
});
