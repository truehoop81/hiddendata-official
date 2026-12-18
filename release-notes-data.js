/**
 * HiddenData Official Website - Release Notes Structured Data (ES Module)
 * Reverse-chronological unified timeline for Android & Chrome Extension.
 * All 8 languages (en, ko, ja, zh_TW, es, de, fr, pt_BR) are strictly synchronized.
 */

export const RELEASE_NOTES_DATA = [
  {
    id: "android-1.0.39",
    platform: "android",
    version: "1.0.39",
    versionCode: 39,
    releaseDate: "2026-12-11",
    channel: "stable",
    isLatest: true,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Google Sign-In Fix, Drive Settings Loading Screen & Stability Improvement",
        fixed: [
          "Fixed an issue where signing in with Google after a fresh install could leave you on the lock screen."
        ],
        improved: [
          "Added a loading screen while Drive settings are checked right after sign-in; a message with retry appears only if the check fails offline.",
          "Improved stability by preserving the previous password verification info in older Drive settings."
        ]
      },
      ko: {
        title: "Google 로그인 문제 수정, Drive 설정 확인 로딩 화면 및 안정성 개선",
        fixed: [
          "앱을 처음 설치한 뒤 Google로 로그인하면 잠금 화면에 머물던 문제를 수정."
        ],
        improved: [
          "로그인 직후 Drive 설정을 확인하는 동안 로딩 화면을 표시하고, 오프라인 등으로 확인에 실패한 경우에만 안내와 재시도를 제공.",
          "구형 Drive 설정에 저장된 이전 비밀번호 확인 정보를 보존해 안정성을 개선."
        ]
      },
      ja: {
        title: "Google ログイン不具合の修正、Drive 設定確認のローディング画面、安定性の向上",
        fixed: [
          "初回インストール後に Google でログインすると、ロック画面から進めなくなる問題を修正。"
        ],
        improved: [
          "ログイン直後の Drive 設定の確認中にローディング画面を表示し、オフラインなどで確認に失敗した場合のみ案内と再試行を表示。",
          "旧形式の Drive 設定にある以前のパスワード確認情報を保持し、安定性を向上。"
        ]
      },
      zh_TW: {
        title: "修正 Google 登入問題、Drive 設定確認載入畫面與穩定性提升",
        fixed: [
          "修正全新安裝後使用 Google 登入時，停留在鎖定畫面的問題。"
        ],
        improved: [
          "登入後確認 Drive 設定時會顯示載入畫面，僅在離線等因素導致確認失敗時才顯示提示並可重試。",
          "保留舊版 Drive 設定中先前的密碼驗證資訊，提升穩定性。"
        ]
      },
      es: {
        title: "Corrección del inicio de sesión con Google, pantalla de carga de Drive y mayor estabilidad",
        fixed: [
          "Corregido un problema por el que, tras una instalación nueva, iniciar sesión con Google dejaba la app en la pantalla de bloqueo."
        ],
        improved: [
          "Pantalla de carga mientras se comprueba la configuración de Drive tras iniciar sesión; solo si falla sin conexión se muestra un aviso con opción de reintentar.",
          "Mayor estabilidad al conservar la información de verificación de la contraseña anterior en configuraciones antiguas de Drive."
        ]
      },
      de: {
        title: "Google-Anmeldung behoben, Ladebildschirm für Drive-Einstellungen & mehr Stabilität",
        fixed: [
          "Behoben: Nach einer Neuinstallation blieb man bei der Google-Anmeldung auf dem Sperrbildschirm hängen."
        ],
        improved: [
          "Ladebildschirm, während direkt nach der Anmeldung die Drive-Einstellungen geprüft werden; nur wenn die Prüfung offline scheitert, erscheinen Hinweis und Wiederholen.",
          "Mehr Stabilität: Bei älteren Drive-Einstellungen bleiben die Prüfinformationen des vorherigen Passworts erhalten."
        ]
      },
      fr: {
        title: "Correction de la connexion Google, écran de chargement des paramètres Drive et stabilité accrue",
        fixed: [
          "Correction d'un problème : après une nouvelle installation, la connexion Google restait bloquée sur l'écran de verrouillage."
        ],
        improved: [
          "Écran de chargement pendant la vérification des paramètres Drive après la connexion ; un message avec option de réessayer n'apparaît que si la vérification échoue hors ligne.",
          "Stabilité améliorée : les informations de vérification de l'ancien mot de passe des anciens paramètres Drive sont conservées."
        ]
      },
      pt_BR: {
        title: "Correção do login com Google, tela de carregamento do Drive e mais estabilidade",
        fixed: [
          "Corrigido um problema em que, após uma instalação nova, entrar com o Google deixava o app preso na tela de bloqueio."
        ],
        improved: [
          "Tela de carregamento enquanto as configurações do Drive são verificadas após o login; um aviso com opção de tentar novamente aparece só se a verificação falhar offline.",
          "Mais estabilidade ao preservar as informações de verificação da senha anterior em configurações antigas do Drive."
        ]
      }
    }
  },
  {
    id: "chrome-1.0.7",
    platform: "chrome",
    version: "1.0.7",
    versionCode: null,
    releaseDate: "2026-12-11",
    channel: "stable",
    isLatest: true,
    links: [
      { labelKey: "linkChromeStore", url: "https://chromewebstore.google.com/detail/npcfbhkjlkgmaefdgdacpkbappcimmbj", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Frame Capture & Interval GIF Maker, Bottom Bar and Cleaner Side Panel Menu",
        added: [
          "Capture frames and make interval GIFs from the in-app player, saved encrypted.",
          "Pick the GIF interval easily with a single slider and ±0.5 s fine-tuning.",
          "A fixed bottom bar now holds the lock and stealth buttons plus a progress bar."
        ],
        improved: [
          "Tidied the side panel menu into a hamburger menu.",
          "Improved stability by preserving the previous password verification info in older Drive settings."
        ]
      },
      ko: {
        title: "프레임 캡처·구간 GIF 만들기, 하단 고정 줄 및 사이드 패널 메뉴 정리",
        added: [
          "인앱 플레이어에서 현재 프레임 캡처와 구간 GIF 만들기를 지원하며, 결과는 암호화되어 저장.",
          "GIF 구간을 슬라이더 하나와 ±0.5초 미세 조정으로 쉽게 선택.",
          "화면 하단 고정 줄에 잠금·스텔스 버튼과 진행 바를 배치."
        ],
        improved: [
          "사이드 패널 메뉴를 햄버거 메뉴로 정리.",
          "구형 Drive 설정에 저장된 이전 비밀번호 확인 정보를 보존해 안정성을 개선."
        ]
      },
      ja: {
        title: "フレームキャプチャ・区間 GIF 作成、下部固定バー、サイドパネルメニューの整理",
        added: [
          "アプリ内プレーヤーで現在のフレームのキャプチャと区間 GIF の作成に対応し、暗号化して保存。",
          "GIF の区間を、スライダー 1 本と ±0.5 秒の微調整で簡単に選択。",
          "画面下部の固定バーにロック／ステルスボタンと進行バーを配置。"
        ],
        improved: [
          "サイドパネルのメニューをハンバーガーメニューに整理。",
          "旧形式の Drive 設定にある以前のパスワード確認情報を保持し、安定性を向上。"
        ]
      },
      zh_TW: {
        title: "畫面擷取與片段 GIF 製作、底部固定列及側邊面板選單整理",
        added: [
          "內建播放器支援擷取目前畫面與製作片段 GIF，並加密儲存。",
          "只需一個滑桿與 ±0.5 秒微調，即可輕鬆選擇 GIF 片段。",
          "畫面底部固定列整合鎖定與隱身按鈕及進度列。"
        ],
        improved: [
          "側邊面板選單整理為漢堡選單。",
          "保留舊版 Drive 設定中先前的密碼驗證資訊，提升穩定性。"
        ]
      },
      es: {
        title: "Captura de fotogramas y GIF por intervalos, barra inferior fija y menú del panel lateral ordenado",
        added: [
          "Captura fotogramas y crea GIF por intervalos desde el reproductor integrado, guardados cifrados.",
          "Elige el intervalo del GIF fácilmente con un solo control deslizante y ajuste fino de ±0,5 s.",
          "Una barra fija inferior reúne los botones de bloqueo y modo sigiloso, y una barra de progreso."
        ],
        improved: [
          "Menú del panel lateral ordenado en un menú de hamburguesa.",
          "Mayor estabilidad al conservar la información de verificación de la contraseña anterior en configuraciones antiguas de Drive."
        ]
      },
      de: {
        title: "Bildaufnahme & Intervall-GIFs, feste untere Leiste und aufgeräumtes Seitenpanel-Menü",
        added: [
          "Einzelbilder aufnehmen und Intervall-GIFs aus dem integrierten Player erstellen – verschlüsselt gespeichert.",
          "GIF-Intervall einfach mit einem Schieberegler und ±0,5 s Feinabstimmung wählen.",
          "Eine feste untere Leiste enthält Sperr- und Stealth-Schaltfläche sowie eine Fortschrittsleiste."
        ],
        improved: [
          "Das Seitenpanel-Menü wurde zu einem Hamburger-Menü aufgeräumt.",
          "Mehr Stabilität: Bei älteren Drive-Einstellungen bleiben die Prüfinformationen des vorherigen Passworts erhalten."
        ]
      },
      fr: {
        title: "Capture d'image et GIF par intervalle, barre fixe en bas et menu du panneau latéral simplifié",
        added: [
          "Capturez des images et créez des GIF par intervalle depuis le lecteur intégré, enregistrés chiffrés.",
          "Choisissez facilement l'intervalle du GIF avec un seul curseur et un réglage fin de ±0,5 s.",
          "Une barre fixe en bas regroupe les boutons de verrouillage et de mode furtif, ainsi qu'une barre de progression."
        ],
        improved: [
          "Menu du panneau latéral réorganisé en menu hamburger.",
          "Stabilité améliorée : les informations de vérification de l'ancien mot de passe des anciens paramètres Drive sont conservées."
        ]
      },
      pt_BR: {
        title: "Captura de quadros e GIF por intervalo, barra inferior fixa e menu do painel lateral organizado",
        added: [
          "Capture quadros e crie GIFs por intervalo no player integrado, salvos criptografados.",
          "Escolha o intervalo do GIF facilmente com um único controle deslizante e ajuste fino de ±0,5 s.",
          "Uma barra fixa inferior reúne os botões de bloqueio e modo furtivo e a barra de progresso."
        ],
        improved: [
          "Menu do painel lateral organizado em menu hambúrguer.",
          "Mais estabilidade ao preservar as informações de verificação da senha anterior em configurações antigas do Drive."
        ]
      }
    }
  },
  {
    id: "android-1.0.38",
    platform: "android",
    version: "1.0.38",
    versionCode: 38,
    releaseDate: "2026-12-10",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Landscape Fullscreen Video Player, In-Memory Frame Capture & Segment GIF Creator",
        added: [
          "Added landscape fullscreen and immersive mode for the in-app video player, preserving playback position across screen rotations.",
          "In-memory frame capture: capture the current video frame and save it directly as an encrypted .jpg.enc in your active vault (local or Google Drive), without leaving a plaintext copy in the gallery.",
          "In-memory segment GIF creator: clip local or cloud video segments (up to 5s, 480px, 10fps) with a lightweight encoder and save directly as encrypted .gif.enc."
        ]
      },
      ko: {
        title: "인앱 비디오 플레이어 가로 전체화면, 메모리 내 프레임 캡처 및 구간 GIF 생성",
        added: [
          "인앱 비디오 플레이어 가로 모드(전체화면) 전환 및 몰입 모드 지원 (화면 회전 시 재생 위치 유지).",
          "메모리 내 현재 프레임 캡처: 갤러리에 평문 사본을 남기지 않고 현재 금고(로컬·Google Drive)에 .jpg.enc 로 바로 암호화 저장.",
          "메모리 내 구간 GIF 생성: 최대 5초·480px·10fps 경량 인코더로 클라우드/로컬 영상 구간을 .gif.enc 로 바로 암호화 저장."
        ]
      },
      ja: {
        title: "動画プレーヤー横画面フルスクリーン、メモリ内フレームキャプチャ・区間 GIF 作成",
        added: [
          "アプリ内動画プレーヤーの横向き（全画面）切替およびイマーシブモードに対応（画面回転時も再生位置を維持）。",
          "メモリ内での現在フレームキャプチャ：ギャラリーに平文のコピーを残さず、現在の金庫（ローカル・Google ドライブ）へ .jpg.enc として直接暗号化保存。",
          "メモリ内での区間 GIF 作成：最大 5 秒・480px・10fps の軽量エンコーダーでクラウド・ローカル動画の区間を .gif.enc として直接暗号化保存。"
        ]
      },
      zh_TW: {
        title: "應用程式內影片播放器橫向全螢幕、記憶體內畫面擷取與片段 GIF 製作",
        added: [
          "支援應用程式內影片播放器橫向模式（全螢幕）切換與沉浸模式（旋轉螢幕時保留播放進度）。",
          "記憶體內擷取目前畫面：不在相簿留下明文副本，直接將目前影格加密為 .jpg.enc 儲存至目前保險庫（本地或 Google Drive）。",
          "記憶體內片段 GIF 製作：使用輕量編碼器（最長 5 秒、480px、10fps）將雲端或本地影片片段直接加密儲存為 .gif.enc。"
        ]
      },
      es: {
        title: "Reproductor en pantalla completa horizontal, captura de fotograma en memoria y creación de GIF por segmentos",
        added: [
          "Modo horizontal (pantalla completa) e inmersivo para el reproductor de video integrado, conservando la posición de reproducción al girar la pantalla.",
          "Captura de fotograma actual en memoria: guarda el fotograma cifrado directamente como .jpg.enc en su bóveda activa (local o Google Drive), sin dejar una copia en claro en la galería.",
          "Creación de GIF por segmentos en memoria: codificador ligero (hasta 5 s, 480 px, 10 fps) para guardar fragmentos de vídeo local o en la nube directamente como .gif.enc cifrado."
        ]
      },
      de: {
        title: "Querformat-Vollbildplayer, Einzelbildaufnahme im Arbeitsspeicher & Segment-GIF-Erstellung",
        added: [
          "Querformat-Vollbild- und immersiver Modus für den integrierten Videoplayer mit Beibehaltung der Wiedergabeposition bei Bildschirmdrehung.",
          "Einzelbildaufnahme im Arbeitsspeicher: Speichert das aktuelle Bild direkt verschlüsselt als .jpg.enc im aktiven Tresor (lokal oder Google Drive), ohne Klartextkopie in der Galerie.",
          "Segment-GIF-Erstellung im Arbeitsspeicher: Leichtgewichtiger Encoder (max. 5 Sek., 480 px, 10 fps) speichert Cloud- oder lokale Videoabschnitte direkt verschlüsselt als .gif.enc."
        ]
      },
      fr: {
        title: "Lecteur vidéo plein écran paysage, capture d'image en mémoire et création de GIF par segment",
        added: [
          "Prise en charge du mode paysage (plein écran) et immersif pour le lecteur vidéo intégré, en conservant la position de lecture lors de la rotation.",
          "Capture d'image actuelle en mémoire : enregistre l'image directement chiffrée en .jpg.enc dans le coffre actif (local ou Google Drive), sans laisser de copie en clair dans la galerie.",
          "Création de GIF par segment en mémoire : encodeur léger (max. 5 s, 480 px, 10 ips) enregistrant directement les extraits vidéo locaux ou cloud en .gif.enc chiffré."
        ]
      },
      pt_BR: {
        title: "Player em tela cheia paisagem, captura de quadro em memória e criador de GIF por trecho",
        added: [
          "Suporte ao modo paisagem (tela cheia) e modo imersivo no player de vídeo integrado, mantendo a posição de reprodução ao girar a tela.",
          "Captura do quadro atual em memória: salva o quadro diretamente criptografado como .jpg.enc no cofre ativo (local ou Google Drive), sem deixar cópia em texto claro na galeria.",
          "Criador de GIF por trecho em memória: codificador leve (até 5 s, 480 px, 10 fps) que salva trechos de vídeos locais ou na nuvem diretamente como .gif.enc criptografado."
        ]
      }
    }
  },
  {
    id: "android-1.0.37",
    platform: "android",
    version: "1.0.37",
    versionCode: 37,
    releaseDate: "2026-12-09",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Unified Drive Filenames, Quick Lock & Dark Theme UX, and Polar API 2026-10",
        improved: [
          "Unified Google Drive encrypted filename convention (removed enc_ prefix) and aligned bidirectional duplicate-handling rules with Chrome.",
          "Redesigned Quick Lock (PIN) setup and change modal UX and increased bottom Safe Area spacing on the Pro upgrade screen.",
          "Improved border and background contrast for text input fields in dark theme.",
          "Updated Polar API license verification to API version 2026-10."
        ],
        fixed: [
          "Reconnected default vault SAF permissions upon app reinstall and prevented duplicate vault entries for the same path.",
          "Fixed permanent folder deletion leaving empty folders behind after deleting inner files."
        ]
      },
      ko: {
        title: "Google Drive 파일명 규격 통일, 간편 잠금·다크 테마 UX 개선 및 Polar API 2026-10 대응",
        improved: [
          "Google Drive 암호화 파일명 규격(enc_ 접두어 제거)을 통일하고 Chrome과 양방향 중복 처리 정책을 일관화.",
          "간편 잠금(PIN) 등록·변경 모달 UX를 개편하고 Pro 업그레이드 화면 하단 여백(Safe Area)을 개선.",
          "다크 테마에서 입력창 테두리 및 배경 시인성을 개선.",
          "Polar API 라이선스 검증을 2026-10 버전에 맞춰 업데이트."
        ],
        fixed: [
          "앱 재설치 시 기본 볼트 SAF 권한 재연결을 지원하고 동일 경로 금고 중복 등록을 방지.",
          "폴더 영구삭제 시 내부 파일만 삭제되고 빈 폴더가 남던 버그 수정."
        ]
      },
      ja: {
        title: "Google Drive ファイル名統一、簡易ロック・ダークテーマ UX 改善および Polar API 2026-10 対応",
        improved: [
          "Google Drive 暗号化ファイル名規則（enc_ 接頭辞を廃止）を統一し、Chrome との双方向重複処理ルールを整合。",
          "簡易ロック（PIN）登録・変更モーダル UX を刷新し、Pro 購入画面下部の余白（Safe Area）を改善。",
          "ダークテーマにおける入力欄の枠線・背景の視認性を向上。",
          "Polar API ライセンス検証を API バージョン 2026-10 に対応。"
        ],
        fixed: [
          "アプリ再インストール時のデフォルト保管庫 SAF 権限再接続に対応し、同一パスの重複登録を防止。",
          "フォルダ完全削除時に内部ファイルのみ削除され空フォルダが残る不具合を修正。"
        ]
      },
      zh_TW: {
        title: "統一 Google Drive 檔名規格、快捷鎖定與深色主題 UX 優化及 Polar API 2026-10 支援",
        improved: [
          "統一 Google Drive 加密檔名規格（移除 enc_ 前綴），並與 Chrome 對齊雙向重複檔案處理規則。",
          "翻新快捷鎖定（PIN）設定與變更視窗 UX，並優化 Pro 升級畫面底部安全區域（Safe Area）留白。",
          "改善深色主題下輸入框的邊框與背景對比度及可視性。",
          "更新 Polar API 授權驗證以支援 2026-10 API 版本。"
        ],
        fixed: [
          "修復重裝應用程式時重新連接預設保險庫 SAF 權限，並防止重複新增相同路徑。",
          "修正永久刪除資料夾時僅刪除內部檔案卻殘留空資料夾的問題。"
        ]
      },
      es: {
        title: "Nombres unificados en Drive, mejoras UX de bloqueo rápido y tema oscuro, y Polar API 2026-10",
        improved: [
          "Unificación del formato de nombres cifrados en Google Drive (eliminación del prefijo enc_) y alineación bidireccional de duplicados con Chrome.",
          "Rediseño UX del modal para configurar/cambiar el bloqueo rápido (PIN) y mayor margen inferior (Safe Area) en la pantalla Pro.",
          "Mejora de contraste y visibilidad en bordes y fondos de campos de entrada en tema oscuro.",
          "Actualización de la verificación de licencias Polar a la versión 2026-10 de la API."
        ],
        fixed: [
          "Reconexión de permisos SAF de la bóveda predeterminada al reinstalar la app, evitando duplicados de la misma ruta.",
          "Corrección al eliminar carpetas de forma permanente para no dejar carpetas vacías tras borrar los archivos internos."
        ]
      },
      de: {
        title: "Einheitliche Drive-Dateinamen, PIN- & Dark-Theme-UX-Update sowie Polar API 2026-10",
        improved: [
          "Vereinheitlichung der verschlüsselten Google Drive-Dateinamen (ohne enc_-Präfix) und Angleichung der beidseitigen Duplikatbehandlung mit Chrome.",
          "Überarbeitetes UX-Modal zum Einrichten/Ändern der Schnellsperre (PIN) sowie verbesserter unterer Safe-Area-Abstand im Pro-Bildschirm.",
          "Verbesserte Sichtbarkeit von Rahmen und Hintergrund bei Eingabefeldern im dunklen Design.",
          "Aktualisierung der Polar-API-Lizenzprüfung auf API-Version 2026-10."
        ],
        fixed: [
          "Wiederherstellung der SAF-Berechtigung für den Standard-Tresor bei Neuinstallation und Verhinderung doppelter Pfadeinträge.",
          "Behoben: Beim dauerhaften Löschen von Ordnern blieben nach dem Entfernen der Dateien leere Ordner zurück."
        ]
      },
      fr: {
        title: "Noms unifiés sur Drive, UX verrouillage rapide & thème sombre, et API Polar 2026-10",
        improved: [
          "Unification du nommage des fichiers chiffrés sur Google Drive (suppression du préfixe enc_) et alignement bidirectionnel des doublons avec Chrome.",
          "Refonte UX de la fenêtre d'ajout/modification du verrouillage rapide (PIN) et amélioration de la marge inférieure (Safe Area) de l'écran Pro.",
          "Amélioration du contraste des bordures et fonds des champs de saisie en thème sombre.",
          "Mise à jour de la vérification des licences Polar vers l'API 2026-10."
        ],
        fixed: [
          "Reconnexion des autorisations SAF du coffre par défaut lors de la réinstallation, évitant les entrées en double.",
          "Correction de la suppression définitive de dossiers qui laissait des dossiers vides après suppression des fichiers."
        ]
      },
      pt_BR: {
        title: "Nomes unificados no Drive, UX de bloqueio rápido e tema escuro, e Polar API 2026-10",
        improved: [
          "Padronização dos nomes de arquivos criptografados no Google Drive (remoção do prefixo enc_) e alinhamento bidirecional de duplicados com o Chrome.",
          "Reformulação da UX do modal de cadastro/alteração do bloqueio rápido (PIN) e ajuste do espaçamento inferior (Safe Area) na tela Pro.",
          "Melhoria na visibilidade de bordas e fundos dos campos de texto no tema escuro.",
          "Atualização da verificação de licenças Polar para a versão 2026-10 da API."
        ],
        fixed: [
          "Reconexão das permissões SAF do cofre padrão ao reinstalar o app, evitando cadastros duplicados para o mesmo caminho.",
          "Correção na exclusão permanente de pastas que deixava pastas vazias após remover os arquivos internos."
        ]
      }
    }
  },
  {
    id: "chrome-1.0.6",
    platform: "chrome",
    version: "1.0.6",
    versionCode: null,
    releaseDate: "2026-12-09",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkChromeStore", url: "https://chromewebstore.google.com/detail/npcfbhkjlkgmaefdgdacpkbappcimmbj", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Unified Drive Filenames, Simplified Password Change & Polar API 2026-10",
        improved: [
          "Unified Google Drive encrypted filename convention (removed enc_ prefix) and improved bidirectional duplicate handling and listing parsing.",
          "Simplified master password change flow by removing the local-only option and unifying automatic Google Drive synchronization.",
          "Updated Polar API license verification to API version 2026-10."
        ]
      },
      ko: {
        title: "Google Drive 파일명 규격 통일, 비밀번호 변경 단순화 및 Polar API 2026-10 대응",
        improved: [
          "Google Drive 암호화 파일명 규격(enc_ 접두어 제거)을 통일하고 목록 파싱 및 양방향 중복 처리 정책을 개선.",
          "마스터 비밀번호 변경 UI에서 로컬 전용 옵션을 제거하고 자동 Google Drive 동기화로 단순화.",
          "Polar API 라이선스 검증을 2026-10 버전에 맞춰 업데이트."
        ]
      },
      ja: {
        title: "Google Drive ファイル名統一、パスワード変更の簡素化および Polar API 2026-10 対応",
        improved: [
          "Google Drive 暗号化ファイル名規則（enc_ 接頭辞を廃止）を統一し、一覧解析と双方向重複処理を改善。",
          "マスターパスワード変更画面からローカル専用オプションを廃止し、Google Drive 自動同期に一本化。",
          "Polar API ライセンス検証を API バージョン 2026-10 に対応。"
        ]
      },
      zh_TW: {
        title: "統一 Google Drive 檔名規格、簡化密碼變更流程及支援 Polar API 2026-10",
        improved: [
          "統一 Google Drive 加密檔名規格（移除 enc_ 前綴），並改善清單解析與雙向重複檔案處理。",
          "簡化主密碼變更介面，移除僅限本地選項並統一為自動同步至 Google Drive。",
          "更新 Polar API 授權驗證以支援 2026-10 API 版本。"
        ]
      },
      es: {
        title: "Nombres unificados en Drive, cambio de contraseña simplificado y Polar API 2026-10",
        improved: [
          "Unificación del formato de nombres cifrados en Google Drive (eliminación del prefijo enc_) y mejora en el análisis de listas y duplicados.",
          "Simplificación del cambio de contraseña maestra eliminando la opción solo local y unificando la sincronización automática con Google Drive.",
          "Actualización de la verificación de licencias Polar a la versión 2026-10 de la API."
        ]
      },
      de: {
        title: "Einheitliche Drive-Dateinamen, vereinfachte Passwortänderung & Polar API 2026-10",
        improved: [
          "Vereinheitlichung der verschlüsselten Google Drive-Dateinamen (ohne enc_-Präfix) sowie verbesserte Listenauswertung und Duplikatbehandlung.",
          "Vereinfachter Ablauf beim Ändern des Master-Passworts durch Entfernen der Nur-Lokal-Option zugunsten automatischer Google Drive-Synchronisierung.",
          "Aktualisierung der Polar-API-Lizenzprüfung auf API-Version 2026-10."
        ]
      },
      fr: {
        title: "Noms unifiés sur Drive, changement de mot de passe simplifié et API Polar 2026-10",
        improved: [
          "Unification du nommage des fichiers chiffrés sur Google Drive (suppression du préfixe enc_) et amélioration du parsing et de la gestion des doublons.",
          "Simplification du changement de mot de passe maître en supprimant l'option locale uniquement et en unifiant la synchronisation Google Drive automatique.",
          "Mise à jour de la vérification des licences Polar vers l'API 2026-10."
        ]
      },
      pt_BR: {
        title: "Nomes unificados no Drive, alteração de senha simplificada e Polar API 2026-10",
        improved: [
          "Padronização dos nomes de arquivos criptografados no Google Drive (remoção do prefixo enc_) e melhoria na leitura da listagem e duplicados.",
          "Simplificação na alteração da senha mestra removendo a opção apenas local e unificando a sincronização automática no Google Drive.",
          "Atualização da verificação de licenças Polar para a versão 2026-10 da API."
        ]
      }
    }
  },
  {
    id: "android-1.0.36",
    platform: "android",
    version: "1.0.36",
    versionCode: 36,
    releaseDate: "2026-12-06",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Official Google Play Release, Billing SKU Alignment & Local Key Backup UX",
        added: [
          "Official production release on Google Play Store.",
          "Added non-logged-in local key loss warnings and one-tap Google Drive key backup prompts during setup and in the explorer."
        ],
        improved: [
          "Aligned Google Play in-app Pro billing product ID (lifetime_pro) and cross-platform license verification vectors."
        ]
      },
      ko: {
        title: "Google Play 정식 출시, 인앱 상품 ID 동기화 및 로컬 키 백업 안내 UX",
        added: [
          "Google Play 스토어 정식 프로덕션 출시.",
          "비로그인 상태의 로컬 키 소실 위험 경고 및 Google Drive 키 백업 유도 UX 추가."
        ],
        improved: [
          "Google Play 인앱 Pro 결제 상품 ID(lifetime_pro) 및 크로스 플랫폼 라이선스 검증 벡터 동기화."
        ]
      },
      ja: {
        title: "Google Play 正式リリース、課金商品 ID 同期およびローカル鍵バックアップ案内 UX",
        added: [
          "Google Play ストア正式版リリース。",
          "未ログイン時のローカル鍵消失警告と Google Drive 鍵バックアップ誘導 UX を追加。"
        ],
        improved: [
          "Google Play アプリ内 Pro 課金商品 ID（lifetime_pro）およびクロスプラットフォーム検証ベクターを同期。"
        ]
      },
      zh_TW: {
        title: "Google Play 正式發布、內購商品 ID 同步與本地金鑰備份引導 UX",
        added: [
          "於 Google Play 商店正式推出。",
          "新增未登入 Google 時的本地金鑰遺失警告與 Google Drive 金鑰備份引導介面。"
        ],
        improved: [
          "同步 Google Play 應用程式內購 Pro 商品 ID（lifetime_pro）與跨平台授權驗證向量。"
        ]
      },
      es: {
        title: "Lanzamiento oficial en Google Play, sincronización de SKU y avisos de respaldo de clave",
        added: [
          "Lanzamiento oficial en Google Play Store.",
          "Avisos de pérdida de clave local sin sesión iniciada y accesos directos para respaldar la clave en Google Drive."
        ],
        improved: [
          "Sincronización del ID de producto Pro en Google Play (lifetime_pro) y vectores compartidos de verificación."
        ]
      },
      de: {
        title: "Offizieller Google Play Release, Billing-SKU-Abgleich & Schlüssel-Backup-Hinweise",
        added: [
          "Offizielle Veröffentlichung im Google Play Store.",
          "Warnhinweise zu lokalem Schlüsselverlust ohne Google-Anmeldung sowie direkte Backup-Aufforderungen für Google Drive."
        ],
        improved: [
          "Abgleich der Google Play Pro-Produkt-ID (lifetime_pro) und plattformübergreifender Lizenz-Verifizierungsvektoren."
        ]
      },
      fr: {
        title: "Sortie officielle sur Google Play, alignement SKU et alertes de sauvegarde de clé",
        added: [
          "Lancement officiel sur le Google Play Store.",
          "Avertissements de perte de clé locale hors connexion et incitations à la sauvegarde sur Google Drive."
        ],
        improved: [
          "Alignement de l'identifiant produit Pro Google Play (lifetime_pro) et des vecteurs de vérification multiplateformes."
        ]
      },
      pt_BR: {
        title: "Lançamento oficial no Google Play, alinhamento de SKU e avisos de backup de chave",
        added: [
          "Lançamento oficial na Google Play Store.",
          "Avisos de perda de chave local sem login no Google e atalhos para backup da chave no Google Drive."
        ],
        improved: [
          "Alinhamento do ID de produto Pro no Google Play (lifetime_pro) e dos vetores multiplataforma de verificação."
        ]
      }
    }
  },
  {
    id: "android-1.0.35",
    platform: "android",
    version: "1.0.35",
    versionCode: 35,
    releaseDate: "2026-12-03",
    channel: "beta",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Explorer Productivity, Share-to-Vault Encryption & Source-Verified Pro Licensing",
        added: [
          "File list sorting by name or created date (ascending/descending).",
          "Collapsible category filter bar in the vault explorer.",
          "Switchable 2/3/4-column explorer grid layout.",
          "Direct encrypted import from the Android system Share sheet.",
          "Existing subfolder target selection during Move/Copy transfers (Pro).",
          "In-app PC license key entry and activation dialog.",
          "Batch folder backup (Pro) and duplicate file handling options."
        ],
        improved: [
          "Added loading indicator and duplicate-input lock during vault unlock.",
          "Automatic vault refresh when attaching or detaching external USB/SSD storage.",
          "Source-verified Pro licensing using Google Play public-key signatures and Polar API.",
          "Batch stability for large (3,000+ file) selections and external USB transfers."
        ],
        fixed: [
          "Prevented crashes when receiving shared intents without read URI grants.",
          "Fixed external SSD subfolder listing falling back to the root directory.",
          "Closed a Pro guard bypass that allowed Free users to create subfolders via transfer."
        ]
      },
      ko: {
        title: "탐색기 편의 기능, 공유하기 바로 암호화 및 Pro 라이선스 원천 검증",
        added: [
          "파일 목록 정렬(이름/생성일 오름차순·내림차순) 기능 추가.",
          "카테고리 필터 바 접기/펼치기 지원.",
          "그리드 보기 2·3·4열 전환 지원.",
          "Android 시스템 공유하기를 통한 바로 암호화 보관 지원.",
          "이동/복사 시 기존 하위 폴더 선택 지원(Pro).",
          "앱 내 PC 라이선스 키 직접 입력 및 활성화 지원.",
          "폴더 일괄 백업(Pro) 및 중복 파일 처리 옵션 추가."
        ],
        improved: [
          "금고 잠금 해제 중 로딩 표시 및 중복 입력 차단 적용.",
          "외장 USB/SSD 장착·탈착 시 금고 상태 자동 갱신.",
          "Play 공개키 서명 및 Polar API 기반의 Pro 라이선스 원천 검증 강화.",
          "대량(3,000+개) 파일 선택 처리 및 외장 USB 안정화."
        ],
        fixed: [
          "읽기 권한이 없는 공유 인텐트 저장 시 발생하던 크래시 방지.",
          "외장 SSD 하위 폴더 조회 시 루트로 재조회되던 버그 수정.",
          "Free 사용자가 이동/복사 경로로 하위 폴더를 생성할 수 있던 Pro 가드 누락 수정."
        ]
      },
      ja: {
        title: "エクスプローラー機能強化、共有シートからの直接暗号化、Pro ライセンス原本検証",
        added: [
          "ファイル一覧の並び替え（名前／作成日の昇順・降順）を追加。",
          "カテゴリフィルターバーの折りたたみ／展開に対応。",
          "グリッド表示の 2・3・4 列切り替えに対応。",
          "Android システム共有シートからの直接暗号化保存に対応。",
          "移動・コピー時の既存サブフォルダ選択（Pro）に対応。",
          "アプリ内での PC ライセンスキー直接入力・有効化を追加。",
          "フォルダ一括バックアップ（Pro）および重複ファイル処理オプションを追加。"
        ],
        improved: [
          "保管庫ロック解除中のローディング表示と二重入力防止を追加。",
          "外付け USB/SSD の着脱時に保管庫状態を自動更新。",
          "Google Play 公開鍵署名と Polar API による Pro ライセンス原本検証を強化。",
          "大量（3,000件以上）選択および USB 接続時の安定性を向上。"
        ],
        fixed: [
          "読み取り権限のない共有インテント保存時のクラッシュを防止。",
          "外付け SSD サブフォルダ閲覧時にルートが再取得される不具合を修正。",
          "Free ユーザーが転送先指定からサブフォルダを作成できた Pro ガード漏れを修正。"
        ]
      },
      zh_TW: {
        title: "檔案瀏覽器強化、系統分享直接加密與 Pro 授權來源驗證",
        added: [
          "支援依名稱或建立日期升冪／降冪排序檔案清單。",
          "支援收合與展開分類篩選列。",
          "支援切換 2、3、4 欄格狀檢視。",
          "支援透過 Android 系統分享直接加密匯入檔案。",
          "移動／複製時支援選擇現有子資料夾（Pro）。",
          "新增應用程式內直接輸入並啟用 PC 授權金鑰功能。",
          "新增資料夾批次備份（Pro）與重複檔案處理選項。"
        ],
        improved: [
          "金庫解鎖期間顯示載入指示並防止重複輸入。",
          "插拔外接 USB/SSD 儲存裝置時自動更新金庫狀態。",
          "強化以 Google Play 公鑰簽章與 Polar API 為依據的 Pro 授權來源驗證。",
          "提升大量（3,000 個以上）選取與 USB 傳輸的穩定性。"
        ],
        fixed: [
          "防止接收無讀取權限的分享 Intent 時發生閃退。",
          "修正外接 SSD 子資料夾重新查詢到根目錄的錯誤。",
          "修正 Free 使用者可透過傳輸路徑建立子資料夾的 Pro 權限防護遺漏。"
        ]
      },
      es: {
        title: "Mejoras del explorador, cifrado desde Compartir y verificación Pro de origen",
        added: [
          "Ordenación de archivos por nombre o fecha de creación (ascendente y descendente).",
          "Barra de filtros por categoría contraíble y desplegable.",
          "Cambio de diseño en cuadrícula de 2, 3 o 4 columnas.",
          "Cifrado directo desde la hoja Compartir del sistema Android.",
          "Selección de subcarpetas existentes al mover o copiar archivos (Pro).",
          "Entrada y activación directa de clave de licencia de PC dentro de la app.",
          "Copia de seguridad por lotes de carpetas (Pro) y opciones para archivos duplicados."
        ],
        improved: [
          "Indicador de carga y bloqueo de entrada duplicada al desbloquear la bóveda.",
          "Actualización automática al conectar o desconectar almacenamiento USB/SSD externo.",
          "Verificación Pro directa mediante firma de clave pública de Play y Polar API.",
          "Estabilidad mejorada en selecciones masivas (3,000+ elementos) y uso con USB."
        ],
        fixed: [
          "Prevención de cierres inesperados al compartir URIs sin permiso de lectura.",
          "Corrección de la consulta errónea a la raíz en subcarpetas de SSD externo.",
          "Corrección de la falta de bloqueo Pro al crear subcarpetas mediante transferencia."
        ]
      },
      de: {
        title: "Explorer-Komfort, direktes Teilen in den Tresor & verifizierte Pro-Prüfung",
        added: [
          "Dateisortierung nach Name oder Erstellungsdatum (auf-/absteigend).",
          "Ein- und ausklappbare Kategorie-Filterleiste.",
          "Umschaltbare 2-, 3- und 4-spaltige Rasteransicht.",
          "Direktes verschlüsseltes Speichern über das Android-Teilen-Menü.",
          "Auswahl vorhandener Unterordner beim Verschieben/Kopieren (Pro).",
          "Direkte Eingabe und Aktivierung von PC-Lizenzschlüsseln in der App.",
          "Ordner-Stapelsicherung (Pro) und Optionen für doppelte Dateien."
        ],
        improved: [
          "Ladeanzeige und Schutz vor Mehrfacheingaben beim Entsperren des Tresors.",
          "Automatische Aktualisierung beim An- und Abstecken externer USB/SSD-Laufwerke.",
          "Quellenverifizierte Pro-Prüfung über Play-Signatur (Public Key) und Polar API.",
          "Stabilität bei großen Auswahlen (3.000+ Dateien) und USB-Betrieb erhöht."
        ],
        fixed: [
          "Absturz bei Share-Intents ohne Leseberechtigung verhindert.",
          "Fehlerhafte Root-Abfrage in Unterordnern externer SSDs behoben.",
          "Fehlende Pro-Prüfung beim Erstellen von Unterordnern über den Transfer behoben."
        ]
      },
      fr: {
        title: "Explorateur amélioré, chiffrement via Partage et vérification Pro source",
        added: [
          "Tri des fichiers par nom ou date de création (croissant / décroissant).",
          "Barre de filtres par catégorie repliable et dépliable.",
          "Grille commutable sur 2, 3 ou 4 colonnes.",
          "Importation chiffrée directe depuis la feuille de partage système Android.",
          "Sélection de sous-dossiers existants lors du déplacement/copie (Pro).",
          "Saisie et activation directe de clé de licence PC dans l'application.",
          "Sauvegarde groupée de dossiers (Pro) et options pour fichiers en double."
        ],
        improved: [
          "Indicateur de chargement et blocage des saisies multiples au déverrouillage.",
          "Actualisation automatique lors du branchement/débranchement USB/SSD externe.",
          "Vérification Pro directe via signature clé publique Play et API Polar.",
          "Stabilité renforcée pour les sélections massives (3 000+ fichiers) et l'USB."
        ],
        fixed: [
          "Prévention des plantages lors du partage d'URI sans permission de lecture.",
          "Correction du retour intempestif à la racine dans les sous-dossiers SSD externes.",
          "Correction d'un manque de garde Pro lors de la création de sous-dossiers par transfert."
        ]
      },
      pt_BR: {
        title: "Melhorias no explorador, criptografia via Compartilhar e verificação Pro na fonte",
        added: [
          "Ordenação de arquivos por nome ou data de criação (crescente/decrescente).",
          "Barra de filtro por categoria retrátil e expansível.",
          "Alternância de grade para 2, 3 ou 4 colunas.",
          "Criptografia direta pela folha de compartilhamento do sistema Android.",
          "Seleção de subpastas existentes ao mover/copiar (Pro).",
          "Entrada e ativação direta de chave de licença de PC no aplicativo.",
          "Backup em lote de pastas (Pro) e opções para arquivos duplicados."
        ],
        improved: [
          "Indicador de carregamento e bloqueio de entrada duplicada ao desbloquear o cofre.",
          "Atualização automática ao conectar ou desconectar armazenamento USB/SSD externo.",
          "Verificação Pro na fonte com assinatura de chave pública do Play e Polar API.",
          "Estabilidade aprimorada em seleções em massa (3.000+ arquivos) e uso via USB."
        ],
        fixed: [
          "Prevenção de falhas ao salvar intents compartilhados sem permissão de leitura.",
          "Correção de reconsulta à raiz em subpastas de SSD externo.",
          "Correção da ausência de bloqueio Pro ao criar subpastas na transferência."
        ]
      }
    }
  },
  {
    id: "chrome-1.0.5",
    platform: "chrome",
    version: "1.0.5",
    versionCode: null,
    releaseDate: "2026-12-03",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkChromeStore", url: "https://chromewebstore.google.com/detail/npcfbhkjlkgmaefdgdacpkbappcimmbj", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Polar Source Verification, Cross-Platform License Sync & Least-Privilege Cleanup",
        added: [
          "Added cross-platform Pro license source synchronization with the Android app via Google Drive's appDataFolder."
        ],
        improved: [
          "Strengthened Pro license checks by verifying directly against the Polar API.",
          "Enforced stricter least privilege by removing 2 unused host_permissions entries."
        ],
        fixed: [
          "Fixed missing thumbnails when encrypting and saving image files."
        ]
      },
      ko: {
        title: "Polar 원천 검증, Android 크로스 플랫폼 라이선스 동기화 및 최소 권한 강화",
        added: [
          "Android 앱과 Google Drive appDataFolder 기반 크로스 플랫폼 Pro 라이선스 원천 동기화 지원."
        ],
        improved: [
          "Pro 라이선스 검증을 Polar API 원천 확인 방식으로 강화.",
          "미사용 host_permissions 2개 제거로 최소 권한 원칙 강화."
        ],
        fixed: [
          "이미지 파일 암호화 저장 시 썸네일이 누락되던 버그 수정."
        ]
      },
      ja: {
        title: "Polar 原本検証、Android 連携ライセンス同期および最小権限の強化",
        added: [
          "Android アプリとの Google Drive appDataFolder によるクロスプラットフォーム Pro ライセンス原本同期に対応。"
        ],
        improved: [
          "Pro ライセンス検証を Polar API による原本確認へ強化。",
          "未使用の host_permissions 2件を削除し最小権限を徹底。"
        ],
        fixed: [
          "画像ファイルの暗号化保存時にサムネイルが欠落する不具合を修正。"
        ]
      },
      zh_TW: {
        title: "Polar 來源驗證、跨平台授權同步與最小權限強化",
        added: [
          "支援與 Android 應用程式透過 Google Drive appDataFolder 進行跨平台 Pro 授權來源同步。"
        ],
        improved: [
          "將 Pro 授權驗證強化為透過 Polar API 進行來源確認。",
          "移除 2 項未使用的 host_permissions，進一步落實最小權限原則。"
        ],
        fixed: [
          "修正加密儲存圖片檔案時遺漏縮圖的問題。"
        ]
      },
      es: {
        title: "Verificación Polar en origen, sincronización multiplataforma y menor privilegio",
        added: [
          "Sincronización multiplataforma de licencias Pro en origen con la app de Android mediante appDataFolder en Google Drive."
        ],
        improved: [
          "Verificación de licencias Pro reforzada directamente con la API de Polar.",
          "Eliminación de 2 permisos host_permissions sin uso para reforzar el principio de menor privilegio."
        ],
        fixed: [
          "Corrección de la omisión de miniaturas al cifrar y guardar archivos de imagen."
        ]
      },
      de: {
        title: "Polar-Quellenprüfung, plattformübergreifende Lizenz-Sync & minimale Berechtigungen",
        added: [
          "Plattformübergreifende Pro-Lizenz-Quellensynchronisierung mit der Android-App über Google Drive appDataFolder."
        ],
        improved: [
          "Pro-Lizenzprüfung durch direkte Abfrage über die Polar API gestärkt.",
          "Entfernung von 2 ungenutzten host_permissions-Einträgen für noch strengere Minimalrechte."
        ],
        fixed: [
          "Fehlende Vorschaubilder beim Verschlüsseln und Speichern von Bilddateien behoben."
        ]
      },
      fr: {
        title: "Vérification Polar à la source, sync multiplateforme et moindres privilèges",
        added: [
          "Synchronisation multiplateforme des licences Pro à la source avec l'application Android via appDataFolder sur Google Drive."
        ],
        improved: [
          "Vérification des licences Pro renforcée directement via l'API Polar.",
          "Suppression de 2 entrées host_permissions inutilisées pour renforcer le moindre privilège."
        ],
        fixed: [
          "Correction de l'absence de miniatures lors du chiffrement et de l'enregistrement d'images."
        ]
      },
      pt_BR: {
        title: "Verificação Polar na fonte, sincronização multiplataforma e menor privilégio",
        added: [
          "Sincronização multiplataforma de licença Pro na fonte com o app Android via appDataFolder do Google Drive."
        ],
        improved: [
          "Verificação da licença Pro reforçada com consulta direta à Polar API.",
          "Remoção de 2 entradas host_permissions não utilizadas para reforçar o menor privilégio."
        ],
        fixed: [
          "Correção da ausência de miniaturas ao criptografar e salvar arquivos de imagem."
        ]
      }
    }
  },
  {
    id: "android-1.0.34",
    platform: "android",
    version: "1.0.34",
    versionCode: 34,
    releaseDate: "2026-11-29",
    channel: "beta",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Google Drive appDataFolder Sync & Native Streaming Alignment",
        added: [
          "Synced master vault configuration and Pro license state via Google Drive's isolated appDataFolder (with backward compatibility for legacy root files).",
          "Aligned encrypted Drive video playback with the native single-stream local mirror pipeline (encrypted mirror, no plaintext copy on disk).",
          "Displayed the app version in the navigation drawer footer and added structured OAuth recoverable-exception handling."
        ],
        improved: [
          "Hardened Google Drive sync reliability and Foreground Service (dataSync) handling for Android 16 (API 36).",
          "Preserved Android OAuth grants when signing out from other HiddenData clients."
        ],
        fixed: [
          "Propagated GoogleAuthRecoverableException properly during Drive sync so user re-consent prompts trigger reliably."
        ]
      },
      ko: {
        title: "Google Drive appDataFolder 동기화 및 네이티브 스트리밍 정렬",
        added: [
          "마스터 금고 설정 및 Pro 라이선스 상태를 Google Drive 숨김 공간(appDataFolder)으로 안전하게 동기화(기존 루트 파일 하위 호환 유지).",
          "Chrome 확장과 동일한 단일 스트림 로컬 미러 파이프라인으로 Drive 암호화 영상 재생을 정렬(암호문 미러 사용, 디스크에 평문 사본 없음).",
          "탐색 드로어 하단에 앱 버전을 표시하고 OAuth 재승인 예외 처리를 보강."
        ],
        improved: [
          "Android 16(API 36) 대응 Google Drive 동기화 안정성 및 포그라운드 서비스(dataSync) 처리 개선.",
          "다른 클라이언트에서 로그아웃하더라도 Android OAuth 인증 권한이 유지되도록 격리."
        ],
        fixed: [
          "Drive 동기화 중 OAuth 재승인 예외(GoogleAuthRecoverableException)가 삼켜지지 않고 정상 전파되도록 수정."
        ]
      },
      ja: {
        title: "Google Drive appDataFolder 同期とネイティブストリーミングの統合",
        added: [
          "マスター保管庫設定および Pro ライセンス状態を Google Drive の隔離領域(appDataFolder)で安全に同期（従来のルートファイルとの後方互換性を維持）。",
          "Chrome 拡張機能と同じ単一ストリーム・ローカルミラー方式に Drive 暗号化動画再生を統一（暗号化ミラーを使用し、ディスクに平文コピーは作成しません）。",
          "ナビゲーションドロワー下部にアプリバージョンを表示し、OAuth 再承認の例外処理を追加。"
        ],
        improved: [
          "Android 16 (API 36) 対応の Google Drive 同期安定性とフォアグラウンドサービス (dataSync) の動作を強化。",
          "他クライアントからログアウトしても Android の OAuth 認可が失われないよう保護。"
        ],
        fixed: [
          "Drive 同期中の GoogleAuthRecoverableException を正しく伝播させ、再認証プロンプトが確実に表示されるよう修正。"
        ]
      },
      zh_TW: {
        title: "Google Drive appDataFolder 同步與原生串流架構對齊",
        added: [
          "將主金庫設定與 Pro 授權狀態安全同步至 Google Drive 隔離空間（appDataFolder），並完整相容舊版根目錄檔案。",
          "將 Drive 加密影片播放對齊至與 Chrome 擴充功能一致的單一串流本機鏡像管線（使用加密鏡像，磁碟上不留明文副本）。",
          "於側邊導覽列底部顯示應用程式版本，並新增 OAuth 可恢復授權例外處理。"
        ],
        improved: [
          "強化 Android 16 (API 36) 環境下的 Google Drive 同步穩定性與前景服務（dataSync）處理。",
          "在其他裝置登出時保持 Android 端的 OAuth 授權不受撤銷影響。"
        ],
        fixed: [
          "修正 Drive 同步期間 GoogleAuthRecoverableException 未正確傳遞的問題，確保可正常跳出重新授權提示。"
        ]
      },
      es: {
        title: "Sincronización en appDataFolder de Google Drive y streaming nativo",
        added: [
          "Sincronización de la configuración maestra y licencia Pro en el espacio aislado appDataFolder de Google Drive (con compatibilidad retroactiva).",
          "Alineación de la reproducción de vídeo cifrado en Drive con el flujo único nativo mediante un espejo local cifrado (sin copia en claro en disco).",
          "Visualización de la versión de la app en el cajón de navegación y manejo estructurado de excepciones recuperables de OAuth."
        ],
        improved: [
          "Mayor fiabilidad de sincronización en Google Drive y estabilidad del servicio en primer plano (dataSync) para Android 16 (API 36).",
          "Protección de los permisos OAuth de Android al cerrar sesión desde otros clientes."
        ],
        fixed: [
          "Propagación correcta de GoogleAuthRecoverableException durante la sincronización de Drive para solicitar el reconsentimiento."
        ]
      },
      de: {
        title: "Google Drive appDataFolder-Sync & natives Streaming-Alignment",
        added: [
          "Synchronisierung der Tresor-Masterkonfiguration und des Pro-Lizenzstatus im isolierten appDataFolder von Google Drive (abwärtskompatibel).",
          "Angleichung der verschlüsselten Drive-Videowiedergabe an die native Single-Stream-Pipeline mit verschlüsselter lokaler Spiegelung (keine Klartextkopie auf dem Datenträger).",
          "Anzeige der App-Version in der Navigationsleiste und strukturierte Behandlung wiederherstellbarer OAuth-Ausnahmen."
        ],
        improved: [
          "Erhöhte Zuverlässigkeit der Google Drive-Synchronisierung und Stabilität des Foreground Service (dataSync) unter Android 16 (API 36).",
          "Beibehaltung der Android-OAuth-Berechtigung beim Abmelden auf anderen Geräten."
        ],
        fixed: [
          "Korrekte Weiterleitung von GoogleAuthRecoverableException während der Drive-Synchronisierung für erneute Zustimmungsabfragen."
        ]
      },
      fr: {
        title: "Synchronisation appDataFolder Google Drive et streaming natif",
        added: [
          "Synchronisation de la configuration maîtresse et de la licence Pro dans l'espace isolé appDataFolder de Google Drive (rétrocompatible).",
          "Alignement de la lecture vidéo chiffrée Drive sur le pipeline natif à flux unique avec miroir local chiffré (aucune copie en clair sur le disque).",
          "Affichage de la version de l'application dans le tiroir de navigation et gestion des exceptions OAuth récupérables."
        ],
        improved: [
          "Fiabilité renforcée de la synchronisation Google Drive et stabilité du service de premier plan (dataSync) sur Android 16 (API 36).",
          "Préservation de l'autorisation OAuth Android lors de la déconnexion depuis d'autres clients."
        ],
        fixed: [
          "Propagation correcte de GoogleAuthRecoverableException lors de la synchronisation Drive pour déclencher la ré-autorisation."
        ]
      },
      pt_BR: {
        title: "Sincronização appDataFolder no Google Drive e streaming nativo",
        added: [
          "Sincronização da configuração mestra do cofre e status da licença Pro no espaço isolado appDataFolder do Google Drive (com compatibilidade retroativa).",
          "Alinhamento da reprodução de vídeo criptografado do Drive ao pipeline nativo de fluxo único com espelho local criptografado (sem cópia em texto claro no disco).",
          "Exibição da versão do app no menu lateral e tratamento estruturado de exceções recuperáveis de OAuth."
        ],
        improved: [
          "Maior confiabilidade da sincronização no Google Drive e estabilidade do Foreground Service (dataSync) no Android 16 (API 36).",
          "Preservação das concessões OAuth do Android ao sair da conta em outros clientes."
        ],
        fixed: [
          "Propagação correta de GoogleAuthRecoverableException durante a sincronização no Drive para reautorização."
        ]
      }
    }
  },
  {
    id: "chrome-1.0.4",
    platform: "chrome",
    version: "1.0.4",
    versionCode: null,
    releaseDate: "2026-11-29",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkChromeStore", url: "https://chromewebstore.google.com/detail/npcfbhkjlkgmaefdgdacpkbappcimmbj", external: true },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Native In-Memory Video Stream, Resumable Uploads & appDataFolder V2 Sync",
        added: [
          "Replaced legacy MSE/mp4box playback with a native <video> virtual stream backed by a single-connection OPFS local mirror and fast moov header loading.",
          "Added real-time download and streaming progress indicators with one-click cancellation.",
          "Added resumable chunked uploads for Google Drive files larger than 5 MB with live progress and automatic recovery.",
          "Migrated master vault config and Pro license sync to Google Drive's isolated appDataFolder (V2 schema, backward-compatible)."
        ],
        improved: [
          "Enabled thumbnail generation for large videos (>50 MB) while keeping the 50 MB memory guard for raster images.",
          "Eliminated redundant Pro license PATCH requests when switching to the Drive tab.",
          "Cleared only the local cached OAuth token on sign-out instead of revoking the shared grant remotely."
        ],
        fixed: [
          "Fixed Side Panel unlock stalls caused by premature requestPermission() blocking after extension reload, and removed the premature timeout on manual vault bookmark clicks."
        ]
      },
      ko: {
        title: "네이티브 인메모리 영상 스트리밍, 대용량 이어올리기 및 appDataFolder V2 동기화",
        added: [
          "구형 MSE/mp4box 방식을 제거하고 단일 연결 OPFS 로컬 미러와 즉시 moov 헤더 로드를 지원하는 네이티브 <video> 가상 스트림 도입.",
          "실시간 다운로드·스트리밍 진행률 표시 및 원터치 취소 제어 추가.",
          "5MB 초과 Google Drive 파일 대상 청크 분할 이어올리기(Resumable Upload) 및 실시간 진행률 지원.",
          "금고 마스터 설정 및 Pro 라이선스 동기화를 Google Drive 격리 공간(appDataFolder V2 스키마, 하위 호환)으로 안전 이관."
        ],
        improved: [
          "래스터 이미지 50MB 보호 가드는 유지하면서 대용량(>50MB) 영상의 썸네일 생성을 지원.",
          "Drive 탭 전환 시 불필요하게 반복되던 Pro 라이선스 PATCH 쓰기 호출 제거.",
          "로그아웃 시 원격 /revoke 호출을 제거하고 로컬 캐시 토큰만 정리해 동일 프로젝트의 Android OAuth 권한 보호."
        ],
        fixed: [
          "확장 재로드 후 잠금 해제 시 requestPermission() 선행 대기로 화면 전환이 멈추던 현상 및 북마크 클릭 시 조기 타임아웃 오류 수정."
        ]
      },
      ja: {
        title: "ネイティブインメモリ動画再生、再開可能アップロード、appDataFolder V2 同期",
        added: [
          "従来の MSE/mp4box 方式を廃止し、単一接続の OPFS ローカルミラーと即時 moov ヘッダ読込を備えたネイティブ <video> 仮想ストリームを導入。",
          "リアルタイムのダウンロード・再生進捗表示およびワンクリックキャンセル機能を追加。",
          "5MB 超の Google Drive ファイル向けに分割再開アップロード（Resumable Upload）とリアルタイム進捗バーを実装。",
          "マスター保管庫設定と Pro ライセンス同期を Google Drive の隔離領域 (appDataFolder V2、後方互換) へ移行。"
        ],
        improved: [
          "画像向けの 50MB メモリ保護を維持しつつ、50MB 超の大容量動画のサムネイル生成に対応。",
          "Drive タブ切り替え時の不要な Pro ライセンス PATCH リクエストを削除。",
          "ログアウト時にリモートトークンを失効させずローカルキャッシュのみを削除し、Android 側の OAuth 認可を保護。"
        ],
        fixed: [
          "拡張機能再読み込み後のロック解除停止および保管庫ブックマーククリック時の早期タイムアウト不具合を修正。"
        ]
      },
      zh_TW: {
        title: "原生記憶體串流播放、斷點續傳與 appDataFolder V2 同步",
        added: [
          "移除舊版 MSE/mp4box 架構，改用單一連線 OPFS 本機鏡像與即時 moov 標頭讀取的原生 <video> 虛擬串流。",
          "新增即時下載與串流進度顯示及一鍵取消控制。",
          "為超過 5 MB 的 Google Drive 檔案提供分塊斷點續傳與即時進度追蹤。",
          "將主金庫設定與 Pro 授權同步遷移至 Google Drive 隔離空間（appDataFolder V2 架構，相容舊版）。"
        ],
        improved: [
          "維持圖片 50 MB 記憶體防護的同時，支援超過 50 MB 大型影片的縮圖產生。",
          "移除切換至 Drive 分頁時多餘的 Pro 授權 PATCH 寫入請求。",
          "登出時僅清除本機快取權杖而不遠端撤銷，保護同專案下 Android 端的 OAuth 授權。"
        ],
        fixed: [
          "修正擴充功能重新載入後解鎖卡住以及點擊書籤時過早逾時的權限錯誤。"
        ]
      },
      es: {
        title: "Streaming nativo en memoria, subidas reanudables y sincronización appDataFolder V2",
        added: [
          "Reemplazo de MSE/mp4box por streaming virtual nativo <video> con espejo local OPFS de conexión única y carga rápida de cabecera moov.",
          "Indicadores en tiempo real de descarga y reproducción con cancelación en un clic.",
          "Subidas reanudables por fragmentos para archivos de Google Drive mayores de 5 MB con progreso en vivo.",
          "Migración de la configuración maestra y licencia Pro al espacio aislado appDataFolder (esquema V2 retrocompatible)."
        ],
        improved: [
          "Generación de miniaturas para vídeos grandes (>50 MB) manteniendo el límite de 50 MB para imágenes.",
          "Eliminación de escrituras PATCH redundantes de licencia Pro al cambiar a la pestaña Drive.",
          "Limpieza solo de la caché local de tokens al cerrar sesión para proteger las concesiones OAuth de Android."
        ],
        fixed: [
          "Corrección del bloqueo al desbloquear tras recargar la extensión y del tiempo de espera prematuro al abrir marcadores."
        ]
      },
      de: {
        title: "Natives In-Memory-Videostreaming, Chunk-Uploads & appDataFolder V2-Sync",
        added: [
          "Ersatz von MSE/mp4box durch einen nativen <video>-Stream mit Einzelverbindungs-OPFS-Spiegel und schnellem moov-Header-Abruf.",
          "Echtzeit-Fortschrittsanzeige für Download und Wiedergabe mit Ein-Klick-Abbruch.",
          "Wiederaufnehmbare Chunk-Uploads für Google Drive-Dateien über 5 MB mit Live-Fortschritt.",
          "Migration der Master-Konfiguration und Pro-Lizenzsynchronisierung in den isolierten appDataFolder (V2-Schema, abwärtskompatibel)."
        ],
        improved: [
          "Thumbnail-Erstellung für große Videos (>50 MB) bei Beibehaltung des 50-MB-Schutzes für Rasterbilder.",
          "Überflüssige Pro-Lizenz-PATCH-Anfragen beim Wechsel in den Drive-Tab entfernt.",
          "Beim Abmelden wird nur noch der lokale Token-Cache geleert, um Android-OAuth-Freigaben zu schützen."
        ],
        fixed: [
          "Blockierung beim Entsperren nach Neuladen der Erweiterung sowie vorzeitiges Timeout beim Klick auf Tresor-Lesezeichen behoben."
        ]
      },
      fr: {
        title: "Streaming vidéo natif en mémoire, envois reprenables et sync appDataFolder V2",
        added: [
          "Remplacement de MSE/mp4box par un flux virtuel natif <video> avec miroir local OPFS à connexion unique et chargement rapide de l'en-tête moov.",
          "Indicateurs de progression en temps réel pour le téléchargement et la lecture avec annulation en un clic.",
          "Téléversements segmentés reprenables pour les fichiers Google Drive > 5 Mo avec barre de progression.",
          "Migration de la configuration maîtresse et des licences Pro vers l'espace isolé appDataFolder (schéma V2 rétrocompatible)."
        ],
        improved: [
          "Prise en charge des miniatures pour les vidéos volumineuses (> 50 Mo) tout en conservant la limite de 50 Mo pour les images.",
          "Suppression des requêtes PATCH superflues de licence Pro lors du passage à l'onglet Drive.",
          "Nettoyage du cache local uniquement lors de la déconnexion afin de préserver les autorisations OAuth d'Android."
        ],
        fixed: [
          "Correction du blocage au déverrouillage après rechargement et du délai d'attente prématuré sur les favoris de coffre."
        ]
      },
      pt_BR: {
        title: "Streaming nativo em memória, envios retomáveis e sync appDataFolder V2",
        added: [
          "Substituição do legado MSE/mp4box por streaming virtual nativo <video> com espelho local OPFS de conexão única e carregamento rápido de cabeçalho moov.",
          "Indicadores em tempo real de download e reprodução com cancelamento em um clique.",
          "Envios retomáveis em blocos para arquivos do Google Drive acima de 5 MB com progresso ao vivo.",
          "Migração da configuração mestra e licença Pro para o espaço isolado appDataFolder (esquema V2 retrocompatível)."
        ],
        improved: [
          "Suporte a miniaturas para vídeos grandes (>50 MB) mantendo a proteção de 50 MB para imagens.",
          "Remoção de gravações PATCH redundantes de licença Pro ao alternar para a aba Drive.",
          "Limpeza apenas do cache local de token ao sair, preservando as concessões OAuth do Android."
        ],
        fixed: [
          "Correção do travamento ao desbloquear após recarregar a extensão e do timeout prematuro ao clicar em favoritos do cofre."
        ]
      }
    }
  },
  {
    id: "android-1.0.33",
    platform: "android",
    version: "1.0.33",
    versionCode: 33,
    releaseDate: "2026-11-20",
    channel: "beta",
    isLatest: false,
    links: [
      { labelKey: "linkGooglePlay", url: "https://play.google.com/store/apps/details?id=com.hiddendata", external: true }
    ],
    highlights: {
      en: {
        title: "256-Bit Random MasterSecret, Drive KeySlot Sync & EncryptedSharedPreferences",
        added: [
          "Enforced 256-bit cryptographically random MasterSecret key generation and EncryptedSharedPreferences storage for local vault preferences.",
          "Added cross-platform Google Drive KeySlot synchronization with archived key slot support in GoogleDriveSyncManager."
        ],
        improved: [
          "Unified vault unlock flow and master password change handling across local and Google Drive vaults."
        ],
        fixed: [
          "Resolved duplicate filename handling and file:// URI edge cases during multi-file Google Drive downloads."
        ]
      },
      ko: {
        title: "256비트 무작위 MasterSecret 강제, Drive KeySlot 동기화 및 EncryptedSharedPreferences",
        added: [
          "256비트 무작위 MasterSecret 키 생성 강제 및 로컬 설정의 EncryptedSharedPreferences 암호화 저장 적용.",
          "GoogleDriveSyncManager에 크로스 플랫폼 Drive KeySlot 동기화 및 아카이브 키 슬롯 복구 지원 추가."
        ],
        improved: [
          "로컬 금고와 Google Drive 금고 간의 잠금 해제 흐름 및 마스터 비밀번호 변경 처리 통합."
        ],
        fixed: [
          "Google Drive 다중 다운로드 시 중복 파일명 처리 및 file:// URI 예외 상황 수정."
        ]
      },
      ja: {
        title: "256ビットランダム MasterSecret、Drive KeySlot 同期、EncryptedSharedPreferences",
        added: [
          "暗号学的にランダムな 256ビット MasterSecret 生成の強制と、ローカル設定への EncryptedSharedPreferences 保存を適用。",
          "GoogleDriveSyncManager にクロスプラットフォームの Drive KeySlot 同期およびアーカイブ済みキースロット対応を追加。"
        ],
        improved: [
          "ローカル保管庫と Google Drive 保管庫のロック解除フローおよびマスターパスワード変更処理を統合。"
        ],
        fixed: [
          "Google Drive 複数ファイルダウンロード時の重複ファイル名処理と file:// URI の不具合を修正。"
        ]
      },
      zh_TW: {
        title: "強制 256 位元隨機 MasterSecret、Drive KeySlot 同步與 EncryptedSharedPreferences",
        added: [
          "強制使用 256 位元加密隨機 MasterSecret 金鑰，並以 EncryptedSharedPreferences 加密儲存本機偏好設定。",
          "於 GoogleDriveSyncManager 新增跨平台 Drive KeySlot 同步與歷史金鑰槽復原支援。"
        ],
        improved: [
          "整合本機金庫與 Google Drive 金庫的解鎖流程及主密碼變更處理。"
        ],
        fixed: [
          "修正 Google Drive 多檔下載時的重複檔名處理與 file:// URI 邊界錯誤。"
        ]
      },
      es: {
        title: "MasterSecret aleatorio de 256 bits, sincronización KeySlot y EncryptedSharedPreferences",
        added: [
          "Generación aleatoria criptográfica de MasterSecret de 256 bits y almacenamiento en EncryptedSharedPreferences.",
          "Sincronización multiplataforma de KeySlot en Google Drive con soporte de ranuras archivadas."
        ],
        improved: [
          "Unificación del flujo de desbloqueo y cambio de contraseña maestra entre bóvedas locales y en Drive."
        ],
        fixed: [
          "Corrección de nombres duplicados y casos límite de URI file:// en descargas múltiples de Google Drive."
        ]
      },
      de: {
        title: "256-Bit-Zufalls-MasterSecret, Drive KeySlot-Sync & EncryptedSharedPreferences",
        added: [
          "Kryptografisch zufälliger 256-Bit-MasterSecret und verschlüsselte Speicherung lokaler Einstellungen via EncryptedSharedPreferences.",
          "Plattformübergreifende Google Drive KeySlot-Synchronisierung inkl. archivierter Schlüsselslots."
        ],
        improved: [
          "Vereinheitlichter Entsperr-Ablauf und Master-Passwortwechsel für lokale und Google Drive-Tresore."
        ],
        fixed: [
          "Behandlung doppelter Dateinamen und file://-URI-Sonderfälle bei Mehrfach-Downloads aus Google Drive behoben."
        ]
      },
      fr: {
        title: "MasterSecret aléatoire 256 bits, sync KeySlot Drive et EncryptedSharedPreferences",
        added: [
          "Génération aléatoire cryptographique de MasterSecret 256 bits et stockage local chiffré via EncryptedSharedPreferences.",
          "Synchronisation multiplateforme des KeySlots sur Google Drive avec prise en charge des emplacements archivés."
        ],
        improved: [
          "Unification du déverrouillage et du changement de mot de passe maître entre coffres locaux et Drive."
        ],
        fixed: [
          "Correction de la gestion des noms en double et des URI file:// lors des téléchargements multiples Google Drive."
        ]
      },
      pt_BR: {
        title: "MasterSecret aleatório de 256 bits, sync KeySlot no Drive e EncryptedSharedPreferences",
        added: [
          "Geração criptográfica aleatória de MasterSecret de 256 bits e armazenamento local com EncryptedSharedPreferences.",
          "Sincronização multiplataforma de KeySlot no Google Drive com suporte a slots arquivados."
        ],
        improved: [
          "Fluxo de desbloqueio e alteração de senha mestra unificados entre cofres locais e no Drive."
        ],
        fixed: [
          "Correção no tratamento de nomes duplicados e URIs file:// em downloads múltiplos do Google Drive."
        ]
      }
    }
  },
  {
    id: "chrome-1.0.3",
    platform: "chrome",
    version: "1.0.3",
    versionCode: null,
    releaseDate: "2026-11-20",
    channel: "stable",
    isLatest: false,
    links: [
      { labelKey: "linkChromeStore", url: "https://chromewebstore.google.com/detail/npcfbhkjlkgmaefdgdacpkbappcimmbj", external: true }
    ],
    highlights: {
      en: {
        title: "256-Bit Random MasterSecret, KeySlot Sync & Dual Progress Controls",
        added: [
          "Enforced 256-bit random MasterSecret generation and cross-platform Drive KeySlot synchronization in key-slot-manager.js.",
          "Split crypto and transfer progress bars side by side with pause, resume, and cancel controls."
        ],
        improved: [
          "Enhanced release ZIP packaging verification (build_extension_zip.mjs) and unit test coverage."
        ],
        fixed: [
          "Prevented thumbnail overflow in grid view by stacking file items cleanly and overlaying the selection checkbox.",
          "Fixed unlock thumbnail race conditions and file:// URI handling during Drive multi-downloads."
        ]
      },
      ko: {
        title: "256비트 무작위 MasterSecret, KeySlot 동기화 및 암·복호화/전송 분리 진행바",
        added: [
          "key-slot-manager.js에 256비트 무작위 MasterSecret 생성 강제 및 크로스 플랫폼 Drive KeySlot 동기화 적용.",
          "암·복호화 진행바와 전송 진행바를 좌우로 분리하고 일시정지·재개·취소 컨트롤 추가."
        ],
        improved: [
          "배포 ZIP 패키징 검증(build_extension_zip.mjs) 및 단위 테스트 커버리지 강화."
        ],
        fixed: [
          "그리드 뷰에서 파일 항목 배치 및 체크박스 오버레이를 조정해 썸네일 넘침 현상 해결.",
          "잠금 해제 직후 썸네일 경합 오류 및 Drive 다중 다운로드 시 file:// URI 처리 버그 수정."
        ]
      },
      ja: {
        title: "256ビットランダム MasterSecret、KeySlot 同期、分割進捗コントロール",
        added: [
          "key-slot-manager.js にて 256ビットランダム MasterSecret の生成強制とクロスプラットフォーム Drive KeySlot 同期を実装。",
          "暗号化と転送のプログレスバーを左右に分割し、一時停止・再開・キャンセル操作を追加。"
        ],
        improved: [
          "リリース ZIP パッケージ検証 (build_extension_zip.mjs) とユニットテスト網羅率を向上。"
        ],
        fixed: [
          "グリッド表示でファイル項目と選択チェックボックスの配置を整え、サムネイルのはみ出しを解消。",
          "ロック解除時のサムネイル競合および Drive 複数ダウンロード時の file:// URI 不具合を修正。"
        ]
      },
      zh_TW: {
        title: "256 位元隨機 MasterSecret、KeySlot 同步與雙進度條控制",
        added: [
          "於 key-slot-manager.js 強制採用 256 位元隨機 MasterSecret 與跨平台 Drive KeySlot 同步。",
          "將加解密與傳輸進度條左右分離，並支援暫停、繼續與取消控制。"
        ],
        improved: [
          "強化釋出 ZIP 打包驗證（build_extension_zip.mjs）與單元測試覆蓋率。"
        ],
        fixed: [
          "修正格狀檢視下縮圖溢出的問題，調整項目堆疊與核取方塊疊加樣式。",
          "修復解鎖時縮圖競態問題以及 Drive 多檔下載的 file:// URI 處理錯誤。"
        ]
      },
      es: {
        title: "MasterSecret aleatorio de 256 bits, sync KeySlot y barras de progreso separadas",
        added: [
          "Generación aleatoria de MasterSecret de 256 bits y sincronización KeySlot en Google Drive en key-slot-manager.js.",
          "Barras separadas para cifrado y transferencia con controles de pausa, reanudación y cancelación."
        ],
        improved: [
          "Mejora en la verificación del empaquetado ZIP de lanzamiento (build_extension_zip.mjs) y pruebas unitarias."
        ],
        fixed: [
          "Prevención del desbordamiento de miniaturas en vista de cuadrícula superponiendo la casilla de selección.",
          "Corrección de condiciones de carrera de miniaturas al desbloquear y manejo de URI file://."
        ]
      },
      de: {
        title: "256-Bit-Zufalls-MasterSecret, KeySlot-Sync & getrennte Fortschrittsbalken",
        added: [
          "256-Bit-Zufalls-MasterSecret und plattformübergreifende Drive-KeySlot-Synchronisierung in key-slot-manager.js.",
          "Getrennte Fortschrittsbalken für Krypto und Transfer mit Pause-, Fortsetzen- und Abbruchsteuerung."
        ],
        improved: [
          "Verbesserte ZIP-Paketprüfung (build_extension_zip.mjs) und erweiterte Unit-Tests."
        ],
        fixed: [
          "Überlauf von Vorschaubildern in der Rasteransicht durch gestapelte Elemente und überlagerte Auswahlbox behoben.",
          "Race-Condition bei Entsperr-Thumbnails und file://-URI-Behandlung bei Drive-Mehrfachdownloads behoben."
        ]
      },
      fr: {
        title: "MasterSecret aléatoire 256 bits, sync KeySlot et barres de progression séparées",
        added: [
          "MasterSecret aléatoire 256 bits et synchronisation KeySlot Google Drive dans key-slot-manager.js.",
          "Barres de progression distinctes pour le chiffrement et le transfert avec pause, reprise et annulation."
        ],
        improved: [
          "Vérification renforcée de l'archive ZIP (build_extension_zip.mjs) et couverture de tests."
        ],
        fixed: [
          "Correction du débordement des miniatures en vue grille avec case à cocher superposée.",
          "Correction de la concurrence sur les miniatures au déverrouillage et de la gestion des URI file://."
        ]
      },
      pt_BR: {
        title: "MasterSecret aleatório de 256 bits, sync KeySlot e barras de progresso separadas",
        added: [
          "MasterSecret aleatório de 256 bits e sincronização KeySlot no Google Drive em key-slot-manager.js.",
          "Barras de progresso separadas para criptografia e transferência com controles de pausar, retomar e cancelar."
        ],
        improved: [
          "Verificação aprimorada do pacote ZIP de lançamento (build_extension_zip.mjs) e cobertura de testes."
        ],
        fixed: [
          "Prevenção de estouro de miniaturas na visualização em grade com caixa de seleção sobreposta.",
          "Correção de condição de corrida em miniaturas ao desbloquear e tratamento de URIs file://."
        ]
      }
    }
  }
];
