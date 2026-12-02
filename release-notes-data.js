/**
 * HiddenData Official Website - Release Notes Structured Data (ES Module)
 * Reverse-chronological unified timeline for Android Early Access & Chrome Extension.
 * All 8 languages (en, ko, ja, zh_TW, es, de, fr, pt_BR) are strictly synchronized.
 */

export const RELEASE_NOTES_DATA = [
  {
    id: "android-1.0.34",
    platform: "android",
    version: "1.0.34",
    versionCode: 34,
    releaseDate: "2026-11-29",
    channel: "beta",
    isLatest: true,
    links: [
      { labelKey: "linkEarlyAccess", url: "early-access.html", external: false },
      { labelKey: "linkSecuritySpec", url: "security-architecture.html", external: false }
    ],
    highlights: {
      en: {
        title: "Google Drive appDataFolder Sync & Native Streaming Alignment",
        added: [
          "Synced master vault configuration and Pro license state via Google Drive's isolated appDataFolder (with backward compatibility for legacy root files).",
          "Aligned encrypted Drive video playback with the native single-stream local mirror pipeline for zero-disk playback.",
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
          "Chrome 확장과 동일한 단일 스트림 로컬 미러 파이프라인으로 Drive 암호화 영상 재생을 정렬(디스크 평문 흔적 0B).",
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
          "Chrome 拡張機能と同じ単一ストリーム・ローカルミラー方式に Drive 暗号化動画再生を統一（ディスクへの平文保存ゼロ）。",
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
          "將 Drive 加密影片播放對齊至與 Chrome 擴充功能一致的單一串流本機鏡像管線（零磁碟明文殘留）。",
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
          "Alineación de la reproducción de vídeo cifrado en Drive con el flujo único nativo sin escritura de texto plano en disco.",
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
          "Angleichung der verschlüsselten Drive-Videowiedergabe an die native Single-Stream-Pipeline ohne Klartextspuren auf dem Datenträger.",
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
          "Alignement de la lecture vidéo chiffrée Drive sur le pipeline natif à flux unique sans trace en clair sur le disque.",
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
          "Alinhamento da reprodução de vídeo criptografado do Drive ao pipeline nativo de fluxo único sem gravação em disco.",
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
    isLatest: true,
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
      { labelKey: "linkEarlyAccess", url: "early-access.html", external: false }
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
