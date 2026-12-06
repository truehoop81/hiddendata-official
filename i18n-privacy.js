/**
 * HiddenData Official Website - Privacy & Terms Page I18N Dictionary
 * 8 Supported Languages: ko, en, ja, zh_TW, es, de, fr, pt_BR
 */

export const PRIVACY_I18N = {
  ko: {
    pageTitle: "HiddenData - 개인정보처리방침 및 이용약관 / 환불 정책",
    headerBadge: "Web & Android AES-256 보안 금고",
    navHome: "← 홈으로 돌아가기",
    navFeatures: "기능 소개",
    navSecurity: "보안",
    navCompare: "비교",
    navUseCases: "활용 사례",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Google Play에서 설치",
    navPricing: "요금제",
    navGuide: "Android 연동 가이드",
    navFaq: "FAQ",
    navPrivacy: "개인정보처리방침",
    navReleaseNotes: "릴리즈 노트",
    navTerms: "이용약관 및 환불 정책",
    btnChromeStore: "Chrome 웹스토어에서 설치",
    mainTitle: "개인정보처리방침 및 이용약관",
    lastUpdated: "최종 업데이트: 2026년 12월 3일 | 시행일자: 2026년 12월 3일",
    
    // Privacy Policy Section
    secPrivacyTitle: "1. 개인정보처리방침 (Privacy Policy)",
    zkTitle: "1.1 나만 열 수 있는 완전 비공개 보안(Zero-Knowledge) 원칙",
    zkP1: "HiddenData(이하 '당사' 또는 '본 소프트웨어')는 사용자의 완전한 데이터 프라이버시를 보장하기 위해 설계된 독립형 완전 비공개(Zero-Knowledge) 보안 미디어 금고 솔루션입니다.",
    zkP2: "본 소프트웨어는 검증된 AES-256-GCM 대칭키 암호화 및 PBKDF2-HMAC-SHA256 키 유도 함수를 사용합니다. 사용자의 마스터 비밀번호, 암호화 키, 평문 파일 및 미디어 원본은 오직 사용자의 로컬 기기 휘발성 메모리(RAM)에서만 처리되며, 당사의 원격 서버로 일절 전송되거나 보관되지 않습니다. 클라이언트 사이드 완전 비공개(Zero-Knowledge) 구조로 설계되어 별도의 관리자 복구 키나 백도어가 존재하지 않으며, 오직 마스터 인증 정보를 보유한 사용자 본인만이 데이터를 복호화할 수 있습니다.",
    
    gdriveTitle: "1.2 Google Drive API 사용 및 사용자 데이터 정책 준수 (Limited Use)",
    gdriveP1: "HiddenData는 클라우드 금고 백업 및 크로스 플랫폼(PC Chrome 확장 프로그램 ↔ Android 모바일 앱) 데이터 동기화를 위하여 Google Drive REST API를 사용합니다.",
    gdriveP2: "당사는 Google API 서비스 사용자 데이터 정책(Google API Services User Data Policy) 및 제한적 사용 요구사항(Limited Use Requirements)을 엄격히 준수합니다:",
    gdriveLi1: "최소 권한 원칙(Least Privilege): 당사는 오직 필수적인 최소 권한 스코프인 'https://www.googleapis.com/auth/drive.file'(사용자가 생성한 .enc 암호화 파일 및 볼트 폴더 접근)과 'https://www.googleapis.com/auth/drive.appdata'(마스터 설정 .hiddendata_vault_config.json 및 Pro 라이선스 증빙 .hiddendata_pro_proof_polar.json·.hiddendata_pro_proof_play.json의 안전한 격리 appDataFolder 동기화)만을 요청합니다.",
    gdriveLi2: "타 파일 접근 불가: 당사의 소프트웨어는 사용자의 Google Drive에 저장된 다른 개인 문서, 사진, 폴더 등 HiddenData와 무관한 파일에 대해 일절 접근할 수 없으며 조회 권한조차 보유하지 않습니다.",
    gdriveLi3: "제3자 비공개 및 AI 학습 금지: Google 사용자 데이터는 제3자 광고주, 데이터 브로커에게 절대 판매되거나 전송되지 않으며, 인공지능(AI) 또는 기계학습(ML) 모델의 학습 목적으로 사용되지 않습니다.",
    
    permsTitle: "1.3 Chrome 확장 프로그램 권한 명세",
    permsIntro: "PC 크롬 확장 프로그램은 보안 기능 동작을 위해 아래의 필수 권한만을 사용합니다:",
    permSidePanel: "sidePanel: 브라우징 작업 중 화면 분할을 통해 편리하게 독립형 보안 금고를 열람할 수 있도록 사이드 패널 UI를 제공합니다.",
    permStorage: "storage: 로컬 환경설정(테마, 선택된 금고 경로), 비밀번호 오입력 차단을 위한 안전 검증 해시, Pro 라이선스 확인 상태(결제사 증빙과 Google 계정의 단방향 해시 포함)를 브라우저 내부에 안전하게 저장합니다.",
    permIdentity: "identity: 사용자의 명시적 요청 시 Google Drive 클라우드 금고 연동 및 Pro 라이선스 동기화를 위한 안전한 OAuth2 로그인 토큰을 발급받습니다.",
    permActiveTab: "activeTab: 웹서핑 중 사용자가 직접 선택한 이미지나 파일을 암호화 금고로 드래그 앤 드롭하여 가져올 때 안전한 컨텍스트를 지원합니다.",
    
    dataRetentionTitle: "1.4 데이터 보존 및 삭제 정책",
    dataRetentionP: "당사는 원격 서버에 사용자의 개인정보나 파일 데이터를 일절 저장하지 않으므로, 데이터의 삭제는 전적으로 사용자의 제어 하에 있습니다. 사용자가 로컬 금고 폴더를 삭제하거나, Google Drive에서 HiddenData_Vault 폴더를 삭제하면 해당 데이터는 영구히 파기되며 당사에는 어떠한 잔여 데이터도 남지 않습니다. 다만 Google Drive 앱 전용 숨김 공간(appDataFolder)에 보관되는 마스터 설정 파일과 Pro 라이선스 증빙 파일은 HiddenData_Vault 폴더를 삭제해도 지워지지 않으며, Google Drive 설정의 앱 관리에서 HiddenData의 숨김 앱 데이터를 삭제하거나 앱 연결을 해제하면 삭제할 수 있습니다.",

    // Terms of Service & Refund Section
    secTermsTitle: "2. 이용약관 및 환불 정책 (Terms of Service & Refund Policy)",
    termsAcceptTitle: "2.1 서비스 이용 계약 체결",
    termsAcceptP: "HiddenData 소프트웨어(PC 확장 프로그램 및 Android 모바일 앱)를 다운로드, 설치 또는 사용함으로써 귀하는 본 약관에 동의하게 됩니다. 본 약관에 동의하지 않으시는 경우 소프트웨어의 사용을 즉시 중단하셔야 합니다.",
    
    disclaimerTitle: "2.2 마스터 비밀번호 분실에 대한 중요 안내 (비밀번호 복구 불가 안내)",
    disclaimerWarning: "⚠️ 중요 고지: HiddenData는 개발자도 열 수 없는 완전 비공개(Zero-Knowledge) 암호화를 적용하므로, 사용자가 마스터 비밀번호를 분실할 경우 개발자를 포함한 그 누구도 이를 복원하거나 초기화할 수 있는 뒷문(백도어)이 기술적으로 존재하지 않습니다. 마스터 비밀번호의 안전한 보관 및 백업 책임은 전적으로 사용자 본인에게 있으며, 비밀번호 분실로 인한 데이터 접근 불가에 대해 개발자 및 서비스 제공자는 일체의 책임을 지지 않습니다.",
    
    licenseTitle: "2.3 Pro 라이선스 결제 및 제공 조건",
    licenseP1: "HiddenData Pro 라이선스는 정기 결제가 발생하는 구독 모델이 아닌, 1회 결제로 영구히 소유하는 평생 라이선스(Lifetime License)입니다.",
    licenseP2: "공식 결제 서비스인 Polar(PC Chrome 확장 프로그램) 또는 Google Play(Android 앱)를 통해 1회 결제를 완료하면, 결제사가 구매를 확인하여 로그인한 Google 계정으로 PC와 폰 모두에서 Pro가 적용됩니다. Polar 구매는 구매 이메일이 로그인한 Google 계정과 같아야 하며, Google Play 구매는 결제 시 해당 Google 계정에 묶입니다. 결제는 Google 로그인 후에만 진행할 수 있습니다. Pro는 7일마다 다시 확인하고, 인터넷이 연결되지 않은 경우에는 마지막으로 확인에 성공한 때부터 최대 30일까지 유지되며, 로그아웃하면 해제됩니다.",
    licenseVerifyP: "결제사로 전달되는 정보: Chrome 확장 프로그램에서 구매를 시작하면 구매 이메일을 미리 채우기 위해 로그인한 Google 계정 이메일이 Polar 결제 페이지 주소에 포함됩니다. Polar 구매를 확인할 때 Chrome 확장 프로그램은 Polar에 라이선스 키와 당사의 Polar 조직 ID를 보내고, 키를 활성화할 때에는 Google 계정 이메일의 단방향(SHA-256) 해시 앞 12자가 들어간 활성화 라벨도 함께 보냅니다. 이후 확인에는 라이선스 키, 조직 ID, 활성화 번호를 보냅니다. Android 앱도 Polar 구매를 확인할 때 Polar에 라이선스 키와 당사의 Polar 조직 ID를 보내고, 키를 활성화할 때에는 Google 계정 이메일의 단방향(SHA-256) 해시 앞 12자가 들어간 활성화 라벨도 함께 보냅니다. 이후 확인에는 라이선스 키, 조직 ID, 활성화 번호를 보냅니다. Chrome 확장 프로그램과 Android 앱 모두에서 Polar가 돌려주는 구매자 이메일은 기기 안에서 로그인한 Google 계정과 비교하는 데에만 쓰이며 저장되지 않습니다. 또한 Android 앱은 Google Play에 구매의 계정 식별값으로 Google 계정 이메일의 단방향 해시를 전달합니다. Google Drive에 보관되는 증빙 파일에도 이 단방향 해시가 들어 있습니다. 이 정보는 구매 확인에만 사용되며, 당사는 이를 받는 서버를 운영하지 않습니다.",
    
    refundTitle: "2.4 14일 환불 정책 (Refund Policy - Polar 준수)",
    refundP1: "당사는 Polar(공식 상거래 대행사, Merchant of Record)의 표준 소비자 보호 규정을 완벽하게 준수합니다.",
    refundP2: "디지털 소프트웨어 라이선스의 특성상 결제 즉시 기능이 활성화되지만, 결제일로부터 14일 이내에 기술적 결함으로 인해 소프트웨어의 정상적인 구동이 불가능하거나 서비스에 만족하지 못하신 경우 전액 환불을 요청하실 수 있습니다.",
    refundLi1: "환불 요청 방법: 주문 번호(Order ID) 및 결제 시 입력하신 이메일 주소를 기재하여 공식 고객지원팀(support@hiddendata.app)으로 문의해 주시면 영업일 기준 24~48시간 이내에 확인 후 환불 처리를 도와드립니다.",
    refundLi2: "환불 제한 사항: 마스터 비밀번호 분실로 인한 본인 데이터 열람 불가 사유 등 소프트웨어 자체의 결함이 아닌 사용자의 관리 부주의로 인한 사유는 디지털 콘텐츠 특성상 환불이 제한될 수 있습니다.",
    
    contactTitle: "2.5 개발자 문의 및 고객지원",
    contactP: "소프트웨어 사용 중 기술적 문제, 라이선스 활성화 오류, 또는 제안 사항이 있으신 경우 언제든지 아래의 공식 창구로 문의해 주시기 바랍니다.",
    contactEmail: "공식 고객지원 이메일: support@hiddendata.app",
    
    footerTerms: "이용약관 및 환불 정책",
    footerPrivacy: "개인정보처리방침",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  en: {
    pageTitle: "HiddenData - Privacy Policy, Terms of Service & Refund Policy",
    headerBadge: "Web & Android AES-256 Vault",
    navHome: "← Back to Home",
    navFeatures: "Features",
    navSecurity: "Security",
    navCompare: "Compare",
    navUseCases: "Use Cases",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Get on Google Play",
    navPricing: "Pricing",
    navGuide: "Android Guide",
    navFaq: "FAQ",
    navPrivacy: "Privacy Policy",
    navReleaseNotes: "Release Notes",
    navTerms: "Terms & Refund Policy",
    btnChromeStore: "Add to Chrome",
    mainTitle: "Privacy Policy, Terms of Service & Refund Policy",
    lastUpdated: "Last Updated: December 3, 2026 | Effective Date: December 3, 2026",
    
    secPrivacyTitle: "1. Privacy Policy",
    zkTitle: "1.1 Zero-Knowledge Security Architecture Principles",
    zkP1: "HiddenData ('we', 'us', or 'the Software') is an independent zero-knowledge encrypted media vault studio engineered to guarantee absolute data privacy.",
    zkP2: "The Software employs AES-256-GCM authenticated encryption and PBKDF2-HMAC-SHA256 key derivation. Your master password, encryption keys, and raw media files are processed exclusively inside your local device's volatile memory (RAM) and are never transmitted to or stored on remote servers. As a client-side zero-knowledge architecture, no backdoor keys exist, ensuring only the master credential holder can decrypt the data.",
    
    gdriveTitle: "1.2 Google Drive API Usage & Compliance with Limited Use Requirements",
    gdriveP1: "HiddenData utilizes the Google Drive REST API solely for cloud vault backup and cross-platform synchronization between the PC Chrome Extension and the Android Mobile Application.",
    gdriveP2: "We strictly adhere to the Google API Services User Data Policy, including the Limited Use requirements:",
    gdriveLi1: "Principle of Least Privilege: We request only the essential least-privilege scopes: 'https://www.googleapis.com/auth/drive.file' (access to user-created .enc encrypted files and vault folders) and 'https://www.googleapis.com/auth/drive.appdata' (secure synchronization, in the isolated appDataFolder, of master config .hiddendata_vault_config.json and the Pro license proof files .hiddendata_pro_proof_polar.json and .hiddendata_pro_proof_play.json).",
    gdriveLi2: "No Access to Other Files: The Software has no permission, access, or ability to view or modify any of your other documents, photos, or folders stored in your Google Drive.",
    gdriveLi3: "No Third-Party Transfer or AI Training: Google user data is never sold, transferred to third-party brokers or advertisers, nor used to train artificial intelligence (AI) or machine learning (ML) models.",
    
    permsTitle: "1.3 Chrome Extension Permissions Specification",
    permsIntro: "The PC Chrome extension requests only the essential permissions required for its vault operations:",
    permSidePanel: "sidePanel: Provides the side panel interface to inspect and manage your vault while browsing.",
    permStorage: "storage: Safely persists local preferences and the Zero-Knowledge Verifier hash inside your local browser to reject incorrect passwords instantly, along with the Pro license check state (the payment provider's proof and a one-way hash of your Google account).",
    permIdentity: "identity: Acquires secure OAuth2 tokens upon your explicit request to connect Google Drive and sync your Pro license.",
    permActiveTab: "activeTab: Facilitates secure drag-and-drop ingestion of web images or files into your encrypted vault.",
    
    dataRetentionTitle: "1.4 Data Retention & Deletion Policy",
    dataRetentionP: "Because we never store user data or master passwords on remote servers, data deletion is entirely under your control. Deleting your local vault folder or removing the HiddenData_Vault folder from Google Drive completely and permanently deletes your data. The master configuration and Pro license proof files kept in your Google Drive's app-only hidden space (appDataFolder) are not removed by deleting the HiddenData_Vault folder; to remove them, delete HiddenData's hidden app data or disconnect the app in your Google Drive settings (Manage apps).",

    secTermsTitle: "2. Terms of Service & Refund Policy",
    termsAcceptTitle: "2.1 Agreement to Terms",
    termsAcceptP: "By downloading, installing, or using the HiddenData PC Chrome extension or Android mobile application, you agree to be bound by these Terms of Service. If you do not agree, do not use the Software.",
    
    disclaimerTitle: "2.2 Master Password Non-Recoverability Warning (Zero-Knowledge)",
    disclaimerWarning: "⚠️ CRITICAL WARNING: HiddenData implements mathematically unyielding Zero-Knowledge encryption. If you lose your master password, there is NO backdoor and NO recovery mechanism. Neither the developer nor any third party can restore your password or recover your data. You are solely responsible for securing your master password.",
    
    licenseTitle: "2.3 Pro Lifetime License Terms",
    licenseP1: "HiddenData Pro is sold as a one-time purchase Lifetime License with zero recurring subscription fees.",
    licenseP2: "After you complete a one-time payment through Polar (our official Merchant of Record) in the PC Chrome Extension, or through Google Play in the Android app, the payment provider confirms the purchase and Pro is unlocked for the Google account you are signed in with, on both PC and Android. A Polar purchase requires the purchase e-mail to match your signed-in Google account; a Google Play purchase is bound to your Google account at checkout. You must sign in with Google before paying. Pro is re-checked every 7 days; offline, it stays active for up to 30 days after the last successful check, and signing out turns it off.",
    licenseVerifyP: "Information sent to payment providers: When you start a purchase in the Chrome Extension, your Google account e-mail is added to the Polar checkout page address to pre-fill the purchase e-mail. To confirm a Polar purchase, the Chrome Extension sends Polar the license key and HiddenData's Polar organization ID; when activating a key it also sends an activation label that contains the first 12 characters of a one-way (SHA-256) hash of your Google account e-mail. Later checks send the license key, organization ID and activation ID. Likewise, to confirm a Polar purchase, the Android app sends Polar the license key and HiddenData's Polar organization ID; when activating a key it also sends an activation label that contains the first 12 characters of a one-way (SHA-256) hash of your Google account e-mail, and later checks send the license key, organization ID and activation ID. In both the Chrome Extension and the Android app, the purchaser e-mail that Polar returns is only compared, on your device, with your signed-in Google account and is not stored. The Android app also gives Google Play a one-way hash of your Google account e-mail as the account identifier of your purchase. The proof files kept in your Google Drive also contain this one-way hash. These values are used only to confirm your purchase; HiddenData does not operate a server that receives them.",
    
    refundTitle: "2.4 14-Day Money-Back Guarantee (Polar Policy)",
    refundP1: "We comply fully with the consumer protection standards of Polar (Merchant of Record).",
    refundP2: "Although digital licenses are delivered and activated immediately, if you experience technical defects preventing software operation or are dissatisfied within 14 days of purchase, you may request a 100% full refund.",
    refundLi1: "How to Request a Refund: Email our official support team at support@hiddendata.app with your Order ID and purchase email address. We review and process valid refunds within 24–48 business hours.",
    refundLi2: "Limitations: Refunds may be denied if the request is due to user negligence (such as forgotten master passwords) rather than defects in the software itself.",
    
    contactTitle: "2.5 Developer Support & Contact Information",
    contactP: "For technical inquiries, license troubleshooting, or feature suggestions, please contact:",
    contactEmail: "Official Support Email: support@hiddendata.app",
    
    footerTerms: "Terms & Refund Policy",
    footerPrivacy: "Privacy Policy",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  ja: {
    pageTitle: "HiddenData - プライバシーポリシー ＆ 利用規約・返金ポリシー",
    headerBadge: "Web & Android AES-256 暗号化保管庫",
    navHome: "← ホームに戻る",
    navFeatures: "機能",
    navSecurity: "セキュリティ",
    navCompare: "他社比較",
    navUseCases: "活用事例",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Google Play で入手",
    navPricing: "料金プラン",
    navGuide: "Android連携ガイド",
    navFaq: "FAQ",
    navPrivacy: "プライバシーポリシー",
    navReleaseNotes: "リリースノート",
    navTerms: "利用規約と返金ポリシー",
    btnChromeStore: "Chrome に追加",
    mainTitle: "プライバシーポリシー ＆ 利用規約",
    lastUpdated: "最終更新日: 2026年12月3日 | 発効日: 2026年12月3日",
    
    secPrivacyTitle: "1. プライバシーポリシー (Privacy Policy)",
    zkTitle: "1.1 完全プライベート(Zero-Knowledge)セキュリティ原則",
    zkP1: "HiddenData（以下「当ソフトウェア」）は、完全なデータプライバシーを保証するために設計された完全非公開暗号化メディア金庫です。",
    zkP2: "当ソフトウェアはNIST標準のAES-256-GCM認証付き暗号化およびPBKDF2-HMAC-SHA256鍵導出関数を採用しています。マスターパスワード、暗号化キー、平文データはお客様の端末揮発性メモリ(RAM)上でのみ処理され、当社のサーバーに送信・保管されることは一切ありません。クライアント側完全非公開（Zero-Knowledge）設計によりバックドアは存在せず、マスター認証情報を保持するユーザー本人のみがデータを復号できます。",
    
    gdriveTitle: "1.2 Google Drive API の利用および限定使用要件の遵守",
    gdriveP1: "HiddenDataは、クラウドバックアップおよびPC・Android間のデータ同期のためにGoogle Drive REST APIを利用します。",
    gdriveP2: "当社はGoogle APIサービスのユーザーデータポリシーおよび限定使用要件(Limited Use)を厳格に遵守します:",
    gdriveLi1: "最小権限の原則: 当ソフトウェアは必要不可欠な最小権限スコープである「https://www.googleapis.com/auth/drive.file」（作成された.enc暗号化ファイルおよび保管庫フォルダへのアクセス）および「https://www.googleapis.com/auth/drive.appdata」（マスター設定ファイル .hiddendata_vault_config.json およびProライセンス証拠ファイル .hiddendata_pro_proof_polar.json・.hiddendata_pro_proof_play.json の安全なappDataFolder隔離同期）のみを要求します。",
    gdriveLi2: "他ファイルへのアクセス不可: お客様のGoogle Driveに保存されている他のドキュメントや写真には一切アクセスできません。",
    gdriveLi3: "第三者提供およびAI学習の禁止: ユーザーデータが広告主や第三者に提供されることはなく、AIモデルのトレーニングに利用されることもありません。",
    
    permsTitle: "1.3 Chrome拡張機能の権限仕様",
    permsIntro: "PC版Chrome拡張機能は、安全な金庫動作のために以下の必要最小限の権限のみを使用します:",
    permSidePanel: "sidePanel: ブラウジング中にサイドパネルから金庫を快適に操作するためのUIを提供します。",
    permStorage: "storage: ローカル設定、マスターパスワード誤入力防止用の暗号検証ハッシュ、およびProライセンスの確認状態（決済事業者の証拠とGoogleアカウントの一方向ハッシュを含む）をブラウザ内に安全に保存します。",
    permIdentity: "identity: Google Drive連携およびProライセンス同期のための安全なOAuth2認証を行います。",
    permActiveTab: "activeTab: Web上の画像やファイルを暗号化金庫へドラッグ＆ドロップで取り込む際に使用します。",
    
    dataRetentionTitle: "1.4 データの保持と削除ポリシー",
    dataRetentionP: "当社のサーバーにはユーザーデータが保存されないため、データの削除はお客様自身で完全に管理できます。ローカルフォルダやGoogle Drive内のHiddenData_Vaultフォルダを削除することで、データは恒久的に消去されます。ただし、Google Driveのアプリ専用の非表示領域（appDataFolder）に保管されるマスター設定ファイルとProライセンス証拠ファイルは、HiddenData_Vaultフォルダを削除しても削除されません。削除するには、Google Driveの設定（アプリの管理）でHiddenDataの非表示アプリデータを削除するか、アプリとの連携を解除してください。",

    secTermsTitle: "2. 利用規約および返金ポリシー (Terms & Refund Policy)",
    termsAcceptTitle: "2.1 規約への同意",
    termsAcceptP: "HiddenDataをダウンロード、インストール、またはご利用いただくことで、本規約に同意したものとみなされます。",
    
    disclaimerTitle: "2.2 パスワード紛失に関する重要事項 (復元不可のご案内)",
    disclaimerWarning: "⚠️ 重要な警告: HiddenDataは開発者も解除できない完全非公開（Zero-Knowledge）暗号化を採用しているため、マスターパスワードを紛失した場合、データを復旧する手段（バックドア）は技術的に存在しません。パスワードの保管責任はお客様にあります。",
    
    licenseTitle: "2.3 Pro永久ライセンスの提供条件",
    licenseP1: "HiddenData Proは月額サブスクリプションではなく、1回のお支払いで永久に利用可能な買い切り型(Lifetime)ライセンスです。",
    licenseP2: "Polar（PC Chrome拡張機能）またはGoogle Play（Androidアプリ）で1回のお支払いを完了すると、決済事業者が購入を確認し、ログイン中のGoogleアカウントでPCとスマホの双方においてProが有効になります。Polarでの購入は購入時のメールアドレスがログイン中のGoogleアカウントと一致している必要があり、Google Playでの購入は決済時にそのGoogleアカウントに紐づけられます。お支払いはGoogleログイン後にのみ可能です。Proは7日ごとに再確認され、オフライン時は最後に確認できた時点から最大30日間維持され、ログアウトすると無効になります。",
    licenseVerifyP: "決済事業者に送信される情報: Chrome拡張機能で購入を開始すると、購入時のメールアドレスを自動入力するため、ログイン中のGoogleアカウントのメールアドレスがPolarの決済ページのアドレスに含まれます。Polarでの購入を確認する際、Chrome拡張機能はPolarにライセンスキーと当社のPolar組織IDを送信し、キーを有効化するときはGoogleアカウントのメールアドレスの一方向（SHA-256）ハッシュの先頭12文字を含む有効化ラベルも送信します。以降の確認では、ライセンスキー、組織ID、有効化番号を送信します。AndroidアプリもPolarでの購入を確認する際、Polarにライセンスキーと当社のPolar組織IDを送信し、キーを有効化するときはGoogleアカウントのメールアドレスの一方向（SHA-256）ハッシュの先頭12文字を含む有効化ラベルも送信します。以降の確認では、ライセンスキー、組織ID、有効化番号を送信します。Chrome拡張機能とAndroidアプリのいずれにおいても、Polarが返す購入者のメールアドレスは、端末内でログイン中のGoogleアカウントとの照合にのみ使用され、保存されません。また、AndroidアプリはGoogle Playには購入のアカウント識別値としてGoogleアカウントのメールアドレスの一方向ハッシュを渡します。Google Driveに保管される証拠ファイルにもこの一方向ハッシュが含まれます。これらの情報は購入の確認にのみ使用され、当社はこれらを受信するサーバーを運営していません。",
    
    refundTitle: "2.4 14日間の返金保証 (Polar 準拠)",
    refundP1: "当社は公式販売代行会社 Polar の消費者保護基準を遵守します。",
    refundP2: "デジタルライセンスの性質上、購入後即時に有効化されますが、技術的な不具合により正常に動作しない場合など、購入後14日以内であれば全額返金を申請いただけます。",
    refundLi1: "返金申請方法: 注文番号と購入時のメールアドレスを記載し、公式サポート(support@hiddendata.app)までご連絡ください。",
    refundLi2: "免責事項: パスワード紛失など、ソフトウェア自体の不具合によらない個人的な過失による場合は返金をお断りすることがあります。",
    
    contactTitle: "2.5 サポートおよびお問い合わせ",
    contactP: "技術的なご質問やライセンスに関するお問い合わせは下記までお気軽にご連絡ください。",
    contactEmail: "公式サポートメール: support@hiddendata.app",
    
    footerTerms: "利用規約と返金ポリシー",
    footerPrivacy: "プライバシーポリシー",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  zh_TW: {
    pageTitle: "HiddenData - 隱私權政策、服務條款與退款政策",
    headerBadge: "Web & Android AES-256 加密金庫",
    navHome: "← 返回首頁",
    navFeatures: "功能特色",
    navSecurity: "安全架構",
    navCompare: "競品比較",
    navUseCases: "應用場景",
    navGooglePlay: "Google Play",
    btnGooglePlay: "前往 Google Play 下載",
    navPricing: "定價方案",
    navGuide: "Android 連動指南",
    navFaq: "常見問題",
    navPrivacy: "隱私權政策",
    navReleaseNotes: "版本更新紀錄",
    navTerms: "服務條款與退款政策",
    btnChromeStore: "加到 Chrome",
    mainTitle: "隱私權政策、服務條款與退款政策",
    lastUpdated: "最後更新日期：2026年12月3日 | 生效日期：2026年12月3日",
    
    secPrivacyTitle: "1. 隱私權政策 (Privacy Policy)",
    zkTitle: "1.1 100% 完全隱私 (Zero-Knowledge) 安全架構原則",
    zkP1: "HiddenData（以下簡稱「本軟體」或「我們」）是一套旨在保證絕對資料隱私的獨立完全私密媒體金庫解決方案。",
    zkP2: "本軟體採用標準 AES-256-GCM 認證加密與 PBKDF2-HMAC-SHA256 金鑰衍生函數。您的主密碼、加密密鑰與原始媒體僅於您的本機記憶體 (RAM) 中運算處理，絕不會上傳或儲存於我們的伺服器。客戶端零知識 (Zero-Knowledge) 架構確保無任何後門金鑰，僅有掌握主憑證的使用者本人能解密資料。",
    
    gdriveTitle: "1.2 Google Drive API 使用與有限使用規範遵循 (Limited Use)",
    gdriveP1: "HiddenData 僅使用 Google Drive REST API 進行雲端金庫備份以及 PC Chrome 擴充功能與 Android 行動版之間的跨裝置資料同步。",
    gdriveP2: "我們嚴格遵守 Google API 服務使用者資料政策 (Google API Services User Data Policy) 及有限使用條款 (Limited Use Requirements)：",
    gdriveLi1: "最小權限原則：我們僅申請必要的最小權限範圍：'https://www.googleapis.com/auth/drive.file'（存取使用者建立的 .enc 加密檔案與保險庫資料夾）與 'https://www.googleapis.com/auth/drive.appdata'（於隔離的 appDataFolder 中安全同步主設定檔 .hiddendata_vault_config.json 與 Pro 授權證明檔 .hiddendata_pro_proof_polar.json、.hiddendata_pro_proof_play.json）。",
    gdriveLi2: "無法讀取其他檔案：本軟體完全無法存取或窺探您 Google Drive 中儲存的其他私人文件、相片或資料夾。",
    gdriveLi3: "禁止第三方分享與 AI 訓練：Google 使用者資料絕不販售或提供給第三方廣告商，亦絕不用於訓練人工智慧 (AI) 或機器學習模型。",
    
    permsTitle: "1.3 Chrome 擴充功能權限說明",
    permsIntro: "PC Chrome 擴充功能僅要求確保金庫正常運作之必要權限：",
    permSidePanel: "sidePanel：提供側邊面板介面，讓您在瀏覽網頁時隨時取用金庫。",
    permStorage: "storage：於本機瀏覽器內安全儲存設定偏好、防範錯誤密碼嘗試的安全驗證雜湊值，以及 Pro 授權確認狀態（含付款服務商的證明資料與 Google 帳號的單向雜湊值）。",
    permIdentity: "identity：於您明確要求時取得安全的 OAuth2 憑證以連動 Google Drive 並同步 Pro 授權。",
    permActiveTab: "activeTab：協助您安全地將網路圖片或檔案拖放匯入至加密金庫中。",
    
    dataRetentionTitle: "1.4 資料保留與刪除政策",
    dataRetentionP: "由於我們不在遠端伺服器保留任何使用者資料，資料刪除完全由您掌控。刪除本機金庫或 Google Drive 上的金庫資料夾，即可永久銷毀資料。但請注意，保存在 Google Drive 應用程式專用隱藏空間（appDataFolder）中的主設定檔與 Pro 授權證明檔，不會因刪除 HiddenData_Vault 資料夾而被移除；若要刪除，請在 Google Drive 設定的「管理應用程式」中刪除 HiddenData 的隱藏應用程式資料，或解除應用程式連結。",

    secTermsTitle: "2. 服務條款與退款政策 (Terms & Refund Policy)",
    termsAcceptTitle: "2.1 同意條款",
    termsAcceptP: "下載、安裝或使用 HiddenData 軟體即表示您同意接受本服務條款。若您不同意，請勿使用本軟體。",
    
    disclaimerTitle: "2.2 主密碼遺失重要通知 (無法找回密碼之架構說明)",
    disclaimerWarning: "⚠️ 重要通知：HiddenData 採用連開發者也無法破解的完全隱私 (Zero-Knowledge) 架構。若您忘記主密碼，本軟體在技術上絕無任何後門可供重設。保管主密碼之責任由使用者自行承擔。",
    
    licenseTitle: "2.3 Pro 終身授權購買與條款",
    licenseP1: "HiddenData Pro 為單次購買的終身授權 (Lifetime License)，絕無每月定期訂閱費用。",
    licenseP2: "透過 Polar（PC Chrome 擴充功能）或 Google Play（Android 應用程式）完成單次付款後，由付款服務商確認購買，Pro 即會針對您登入的 Google 帳號，在電腦與手機兩端啟用。Polar 購買要求購買時的電子郵件與登入的 Google 帳號相同；Google Play 購買則在結帳時綁定該 Google 帳號。須先以 Google 登入才能付款。Pro 每 7 天重新確認一次；離線時，最後一次成功確認後最多維持 30 天；登出後即關閉。",
    licenseVerifyP: "傳送給付款服務商的資訊：在 Chrome 擴充功能中開始購買時，為預先填入購買電子郵件，登入的 Google 帳號電子郵件會附在 Polar 結帳頁面的網址中。確認 Polar 購買時，Chrome 擴充功能會向 Polar 傳送授權金鑰與我們的 Polar 組織 ID；啟用金鑰時，還會傳送包含 Google 帳號電子郵件單向（SHA-256）雜湊值前 12 個字元的啟用標籤。之後的確認則傳送授權金鑰、組織 ID 與啟用編號。Android 應用程式確認 Polar 購買時，同樣會向 Polar 傳送授權金鑰與我們的 Polar 組織 ID；啟用金鑰時，還會傳送包含 Google 帳號電子郵件單向（SHA-256）雜湊值前 12 個字元的啟用標籤；之後的確認則傳送授權金鑰、組織 ID 與啟用編號。無論是 Chrome 擴充功能還是 Android 應用程式，Polar 回傳的購買者電子郵件只會在您的裝置上與登入的 Google 帳號比對，不會被儲存。Android 應用程式亦會將 Google 帳號電子郵件的單向雜湊值作為購買的帳號識別值交給 Google Play。保存在 Google Drive 的證明檔也包含此單向雜湊值。這些資訊僅用於確認購買，我們並未營運接收這些資訊的伺服器。",
    
    refundTitle: "2.4 14 天退款保證 (Polar 政策規範)",
    refundP1: "我們完全遵守 Polar 的全球消費者保護標準。",
    refundP2: "雖然數位產品於購買後即時交付，但若在購買日起 14 天內因軟體技術瑕疵導致無法正常使用，您可提出全額退款申請。",
    refundLi1: "退款申請管道：請檢附您的訂單編號 (Order ID) 與購買時的電子郵件信箱，來信至官方技術支援信箱 support@hiddendata.app。",
    refundLi2: "退款限制：因個人遺失主密碼導致無法解密檔案等人為疏失，非屬軟體瑕疵，數位授權恕無法受理退款。",
    
    contactTitle: "2.5 客戶支援與聯絡方式",
    contactP: "如有任何問題或授權疑慮，歡迎隨時與我們聯繫：",
    contactEmail: "官方客戶支援信箱：support@hiddendata.app",
    
    footerTerms: "服務條款與退款政策",
    footerPrivacy: "隱私權政策",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  es: {
    pageTitle: "HiddenData - Política de Privacidad, Términos y Reembolso",
    headerBadge: "Bóveda AES-256 para Web y Android",
    navHome: "← Volver al Inicio",
    navFeatures: "Funciones",
    navSecurity: "Seguridad",
    navCompare: "Comparativa",
    navUseCases: "Casos de Uso",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Disponible en Google Play",
    navPricing: "Precios",
    navGuide: "Guía Android",
    navFaq: "Preguntas",
    navPrivacy: "Privacidad",
    navReleaseNotes: "Notas de la versión",
    navTerms: "Términos y Reembolso",
    btnChromeStore: "Añadir a Chrome",
    mainTitle: "Política de Privacidad, Términos de Servicio y Reembolso",
    lastUpdated: "Última actualización: 3 de diciembre de 2026 | Fecha de vigencia: 3 de diciembre de 2026",
    
    secPrivacyTitle: "1. Política de Privacidad (Privacy Policy)",
    zkTitle: "1.1 Principios de Seguridad y Privacidad Absoluta (Zero-Knowledge)",
    zkP1: "HiddenData ('el Software') es una solución de bóveda privada diseñada bajo una estricta arquitectura 100% confidencial (Zero-Knowledge) para garantizar la privacidad absoluta de sus datos.",
    zkP2: "El Software utiliza cifrado autenticado estándar AES-256-GCM y derivación de claves PBKDF2-HMAC-SHA256. Su contraseña maestra, claves de descifrado y archivos multimedia se procesan exclusivamente en la memoria de su dispositivo local (RAM) y nunca se transmiten ni almacenan en nuestros servidores. Al tratarse de una arquitectura de conocimiento cero (Zero-Knowledge), no existen puertas traseras y únicamente el titular de las credenciales maestras puede descifrar los datos.",
    
    gdriveTitle: "1.2 Uso de Google Drive API y Cumplimiento de 'Limited Use'",
    gdriveP1: "HiddenData utiliza la API de Google Drive únicamente para copias de seguridad en la nube y sincronización entre la extensión de PC y la aplicación móvil Android.",
    gdriveP2: "Cumplimos estrictamente con la Política de Datos de Usuario de los Servicios de Google API, incluidos los requisitos de Uso Limitado (Limited Use):",
    gdriveLi1: "Principio de privilegio mínimo: Solo solicitamos los permisos estrictamente necesarios: 'https://www.googleapis.com/auth/drive.file' (acceso a archivos cifrados .enc y carpetas de la bóveda creados por el usuario) y 'https://www.googleapis.com/auth/drive.appdata' (sincronización segura, en la carpeta aislada appDataFolder, de la configuración maestra .hiddendata_vault_config.json y de los archivos de prueba de la licencia Pro .hiddendata_pro_proof_polar.json y .hiddendata_pro_proof_play.json).",
    gdriveLi2: "Sin acceso a otros archivos: El Software no tiene permiso ni capacidad para ver o modificar ningún otro documento, foto o carpeta de su Google Drive.",
    gdriveLi3: "Prohibición de venta a terceros y entrenamiento de IA: Los datos de Google nunca se venden ni se transfieren a intermediarios publicitarios, ni se utilizan para entrenar modelos de Inteligencia Artificial (IA).",
    
    permsTitle: "1.3 Permisos de la Extensión de Chrome",
    permsIntro: "La extensión de PC Chrome solo solicita los permisos esenciales para su funcionamiento:",
    permSidePanel: "sidePanel: Proporciona la interfaz del panel lateral para administrar su bóveda mientras navega.",
    permStorage: "storage: Guarda de forma segura en el navegador las preferencias locales, el hash de verificación de seguridad y el estado de la comprobación de la licencia Pro (la prueba del proveedor de pagos y un hash unidireccional de su cuenta de Google).",
    permIdentity: "identity: Permite la autenticación segura OAuth2 al conectar su cuenta de Google Drive para la sincronización Pro.",
    permActiveTab: "activeTab: Permite arrastrar y soltar imágenes o archivos web directamente a la bóveda cifrada.",
    
    dataRetentionTitle: "1.4 Retención y Eliminación de Datos",
    dataRetentionP: "Al no almacenar datos en servidores externos, el borrado de sus archivos está totalmente en sus manos. Al eliminar su carpeta de bóveda local o la carpeta HiddenData_Vault en Google Drive, los datos se destruyen permanentemente. Sin embargo, el archivo de configuración maestra y los archivos de prueba de la licencia Pro guardados en el espacio oculto exclusivo de la app (appDataFolder) de su Google Drive no se eliminan al borrar la carpeta HiddenData_Vault; para eliminarlos, borre los datos ocultos de HiddenData o desconecte la app en la configuración de Google Drive (Administrar aplicaciones).",

    secTermsTitle: "2. Términos de Servicio y Política de Reembolso",
    termsAcceptTitle: "2.1 Aceptación de los Términos",
    termsAcceptP: "Al descargar, instalar o utilizar HiddenData, usted acepta estos Términos de Servicio.",
    
    disclaimerTitle: "2.2 Advertencia de No Recuperabilidad de la Contraseña Maestra (Zero-Knowledge)",
    disclaimerWarning: "⚠️ ADVERTENCIA CRÍTICA: HiddenData implementa cifrado de Privacidad Absoluta (Zero-Knowledge) matemáticamente estricto. Si olvida su contraseña maestra, NO existe ninguna puerta trasera ni mecanismo de recuperación. Ni el desarrollador ni terceros pueden recuperar sus datos. La custodia de su contraseña es de su exclusiva responsabilidad.",
    
    licenseTitle: "2.3 Licencia Pro de por Vida",
    licenseP1: "HiddenData Pro se adquiere mediante pago único con licencia de por vida (Lifetime License), sin tarifas de suscripción periódicas.",
    licenseP2: "Tras completar el pago único a través de Polar (extensión de Chrome en PC) o de Google Play (app de Android), el proveedor de pagos confirma la compra y Pro se activa, en PC y en Android, para la cuenta de Google con la que haya iniciado sesión. En una compra con Polar, el correo de compra debe coincidir con esa cuenta de Google; una compra con Google Play queda vinculada a su cuenta de Google al pagar. Debe iniciar sesión con Google antes de pagar. Pro se vuelve a comprobar cada 7 días; sin conexión, sigue activo hasta 30 días después de la última comprobación correcta, y al cerrar sesión se desactiva.",
    licenseVerifyP: "Información enviada a los proveedores de pago: al iniciar una compra en la extensión de Chrome, el correo de su cuenta de Google se añade a la dirección de la página de pago de Polar para rellenar previamente el correo de compra. Para confirmar una compra con Polar, la extensión de Chrome envía a Polar la clave de licencia y el ID de organización de Polar de HiddenData; al activar una clave, envía además una etiqueta de activación que contiene los primeros 12 caracteres de un hash unidireccional (SHA-256) del correo de su cuenta de Google. Las comprobaciones posteriores envían la clave de licencia, el ID de organización y el ID de activación. Del mismo modo, para confirmar una compra con Polar, la app de Android envía a Polar la clave de licencia y el ID de organización de Polar de HiddenData; al activar una clave, envía además una etiqueta de activación que contiene los primeros 12 caracteres de un hash unidireccional (SHA-256) del correo de su cuenta de Google, y las comprobaciones posteriores envían la clave de licencia, el ID de organización y el ID de activación. Tanto en la extensión de Chrome como en la app de Android, el correo del comprador que devuelve Polar solo se compara en su dispositivo con su cuenta de Google con sesión iniciada y no se almacena. La app de Android también entrega a Google Play un hash unidireccional del correo de su cuenta de Google como identificador de cuenta de la compra. Los archivos de prueba guardados en su Google Drive también contienen ese hash unidireccional. Estos datos solo se usan para confirmar su compra; HiddenData no opera ningún servidor que los reciba.",
    
    refundTitle: "2.4 Garantía de Reembolso de 14 Días (Polar)",
    refundP1: "Cumplimos con las normativas de protección al consumidor de Polar (Merchant of Record).",
    refundP2: "Si dentro de los 14 días posteriores a la compra experimenta problemas técnicos que impidan el uso del software o no queda satisfecho, puede solicitar un reembolso completo.",
    refundLi1: "Cómo solicitarlo: Envíe un correo a support@hiddendata.app con su número de orden (Order ID) y el correo utilizado en la compra.",
    refundLi2: "Restricciones: La pérdida u olvido de su contraseña maestra no constituye un defecto del software y no califica para reembolso.",
    
    contactTitle: "2.5 Soporte y Contacto",
    contactP: "Para asistencia técnica o consultas sobre su licencia, escríbanos a:",
    contactEmail: "Correo oficial de soporte: support@hiddendata.app",
    
    footerTerms: "Términos y Política de Reembolso",
    footerPrivacy: "Política de Privacidad",
    footerCopyright: "© 2026 HiddenData Team. Todos los derechos reservados."
  },

  de: {
    pageTitle: "HiddenData - Datenschutzerklärung, AGB & Rückerstattungsrichtlinie",
    headerBadge: "Web & Android AES-256 Tresor",
    navHome: "← Zurück zur Startseite",
    navFeatures: "Funktionen",
    navSecurity: "Sicherheit",
    navCompare: "Vergleich",
    navUseCases: "Anwendungsfälle",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Bei Google Play laden",
    navPricing: "Preise",
    navGuide: "Android-Anleitung",
    navFaq: "FAQ",
    navPrivacy: "Datenschutz",
    navReleaseNotes: "Versionshinweise",
    navTerms: "AGB & Rückerstattung",
    btnChromeStore: "Zu Chrome hinzufügen",
    mainTitle: "Datenschutzerklärung, Nutzungsbedingungen & Rückerstattung",
    lastUpdated: "Zuletzt aktualisiert: 3. Dezember 2026 | Gültig ab: 3. Dezember 2026",
    
    secPrivacyTitle: "1. Datenschutzerklärung (Privacy Policy)",
    zkTitle: "1.1 Zero-Knowledge-Sicherheitsprinzip",
    zkP1: "HiddenData ('die Software') ist ein unabhängiges Zero-Knowledge-Medientresor-Studio, das für absolute Datensicherheit entwickelt wurde.",
    zkP2: "Die Software nutzt standardisierte AES-256-GCM-Verschlüsselung und PBKDF2-HMAC-SHA256-Schlüsselableitung. Ihr Master-Passwort, Entschlüsselungsschlüssel und Mediendateien verbleiben ausschließlich im flüchtigen Speicher (RAM) Ihres lokalen Geräts und werden niemals an Server übertragen. Dank der Zero-Knowledge-Architektur existieren keine Hintertüren, sodass ausschließlich der Inhaber des Master-Passworts die Daten entschlüsseln kann.",
    
    gdriveTitle: "1.2 Google Drive API & Einhaltung der 'Limited Use'-Vorgaben",
    gdriveP1: "HiddenData verwendet die Google Drive REST API ausschließlich für das Cloud-Backup und die Synchronisation zwischen PC und Android-App.",
    gdriveP2: "Wir halten uns strikt an die Richtlinien für Nutzerdaten der Google API-Dienste und deren 'Limited Use'-Anforderungen:",
    gdriveLi1: "Prinzip der geringsten Rechte: Wir fordern ausschließlich die erforderlichen Mindestberechtigungen an: 'https://www.googleapis.com/auth/drive.file' (Zugriff auf vom Nutzer erstellte .enc-Dateien und Tresor-Ordner) und 'https://www.googleapis.com/auth/drive.appdata' (sichere Synchronisation der Master-Konfiguration .hiddendata_vault_config.json und der Pro-Lizenznachweise .hiddendata_pro_proof_polar.json und .hiddendata_pro_proof_play.json im isolierten appDataFolder).",
    gdriveLi2: "Kein Zugriff auf andere Dateien: Die Software hat keinerlei Zugriff auf andere persönliche Dokumente, Fotos oder Ordner in Ihrem Google Drive.",
    gdriveLi3: "Keine Weitergabe an Dritte & kein KI-Training: Google-Nutzerdaten werden weder an Dritte verkauft noch zum Trainieren von Modellen für künstliche Intelligenz (KI) verwendet.",
    
    permsTitle: "1.3 Berechtigungen der Chrome-Erweiterung",
    permsIntro: "Die PC Chrome-Erweiterung nutzt ausschließlich technisch erforderliche Berechtigungen:",
    permSidePanel: "sidePanel: Ermöglicht die komfortable Nutzung des Tresors über die Browser-Seitenleiste.",
    permStorage: "storage: Speichert lokale Einstellungen, den Sicherheits-Prüfhash und den Status der Pro-Lizenzprüfung (Nachweis des Zahlungsanbieters und ein Einweg-Hash Ihres Google-Kontos) sicher im Browser.",
    permIdentity: "identity: Gewährleistet sichere OAuth2-Authentifizierung bei der Verknüpfung mit Google Drive.",
    permActiveTab: "activeTab: Erleichtert das sichere Hinzufügen von Web-Bildern oder Dateien in den Tresor per Drag-and-Drop.",
    
    dataRetentionTitle: "1.4 Datenspeicherung & Löschung",
    dataRetentionP: "Da keine Daten auf unseren Servern gespeichert werden, liegt die Datenlöschung vollständig in Ihren Händen. Wenn Sie Ihren lokalen Tresor oder den HiddenData_Vault-Ordner auf Google Drive löschen, werden alle Daten unwiderruflich vernichtet. Die Master-Konfiguration und die Pro-Lizenznachweise im app-exklusiven versteckten Bereich (appDataFolder) Ihres Google Drive werden jedoch durch das Löschen des Ordners HiddenData_Vault nicht entfernt; zum Entfernen löschen Sie die versteckten App-Daten von HiddenData oder trennen die App in den Google-Drive-Einstellungen (Apps verwalten).",

    secTermsTitle: "2. Nutzungsbedingungen & Rückerstattungsrichtlinie",
    termsAcceptTitle: "2.1 Zustimmung zu den Bedingungen",
    termsAcceptP: "Mit dem Herunterladen oder der Nutzung von HiddenData erklären Sie sich mit diesen Bedingungen einverstanden.",
    
    disclaimerTitle: "2.2 Warnung vor Unwiederbringlichkeit des Master-Passworts",
    disclaimerWarning: "⚠️ WICHTIGER HINWEIS: HiddenData basiert auf kompromissloser Zero-Knowledge-Verschlüsselung. Bei Verlust des Master-Passworts gibt es technisch KEINE Hintertür und KEINE Möglichkeit zur Wiederherstellung. Die Verantwortung für die Verwahrung des Passworts liegt allein beim Nutzer.",
    
    licenseTitle: "2.3 Pro Lebenslange Lizenz",
    licenseP1: "HiddenData Pro wird als Einmalkauf (Lifetime License) ohne wiederkehrende Abogebühren angeboten.",
    licenseP2: "Nach Abschluss der Einmalzahlung über Polar (Chrome-Erweiterung am PC) oder Google Play (Android-App) bestätigt der Zahlungsanbieter den Kauf, und Pro wird für das angemeldete Google-Konto auf PC und Android freigeschaltet. Bei einem Polar-Kauf muss die Kauf-E-Mail mit dem angemeldeten Google-Konto übereinstimmen; ein Google-Play-Kauf wird beim Bezahlen an Ihr Google-Konto gebunden. Vor der Zahlung ist eine Google-Anmeldung erforderlich. Pro wird alle 7 Tage neu geprüft; offline bleibt es bis zu 30 Tage nach der letzten erfolgreichen Prüfung aktiv, und bei Abmeldung wird es deaktiviert.",
    licenseVerifyP: "An Zahlungsanbieter übermittelte Daten: Wenn Sie in der Chrome-Erweiterung einen Kauf beginnen, wird die E-Mail-Adresse Ihres Google-Kontos an die Adresse der Polar-Bezahlseite angehängt, um die Kauf-E-Mail vorab auszufüllen. Zur Bestätigung eines Polar-Kaufs sendet die Chrome-Erweiterung den Lizenzschlüssel und die Polar-Organisations-ID von HiddenData an Polar; bei der Aktivierung eines Schlüssels sendet sie zusätzlich ein Aktivierungslabel mit den ersten 12 Zeichen eines Einweg-Hashes (SHA-256) Ihrer Google-Konto-E-Mail. Spätere Prüfungen senden Lizenzschlüssel, Organisations-ID und Aktivierungs-ID. Ebenso sendet die Android-App zur Bestätigung eines Polar-Kaufs den Lizenzschlüssel und die Polar-Organisations-ID von HiddenData an Polar; bei der Aktivierung eines Schlüssels sendet sie zusätzlich ein Aktivierungslabel mit den ersten 12 Zeichen eines Einweg-Hashes (SHA-256) Ihrer Google-Konto-E-Mail, und spätere Prüfungen senden Lizenzschlüssel, Organisations-ID und Aktivierungs-ID. Sowohl in der Chrome-Erweiterung als auch in der Android-App wird die von Polar zurückgegebene E-Mail des Käufers nur auf Ihrem Gerät mit dem angemeldeten Google-Konto verglichen und nicht gespeichert. Zudem übergibt die Android-App Google Play einen Einweg-Hash Ihrer Google-Konto-E-Mail als Kontokennung des Kaufs. Auch die in Ihrem Google Drive gespeicherten Nachweisdateien enthalten diesen Einweg-Hash. Diese Daten dienen ausschließlich der Kaufbestätigung; HiddenData betreibt keinen Server, der sie empfängt.",
    
    refundTitle: "2.4 14 Tage Geld-zurück-Garantie (Polar)",
    refundP1: "Wir halten uns vollständig an die Verbraucherschutzstandards von Polar (Merchant of Record).",
    refundP2: "Sollte die Software innerhalb von 14 Tagen nach dem Kauf technische Mängel aufweisen oder Sie nicht zufrieden sein, erstatten wir Ihnen den vollen Betrag zurück.",
    refundLi1: "Antragstellung: Senden Sie Ihre Bestellnummer und E-Mail-Adresse an support@hiddendata.app.",
    refundLi2: "Einschränkungen: Ein Verlust des Master-Passworts stellt keinen Softwaremangel dar und berechtigt nicht zur Rückerstattung.",
    
    contactTitle: "2.5 Entwickler-Support & Kontakt",
    contactP: "Bei Fragen oder technischen Problemen wenden Sie sich bitte an:",
    contactEmail: "Offizielle Support-E-Mail: support@hiddendata.app",
    
    footerTerms: "AGB & Rückerstattung",
    footerPrivacy: "Datenschutzerklärung",
    footerCopyright: "© 2026 HiddenData Team. Alle Rechte vorbehalten."
  },

  fr: {
    pageTitle: "HiddenData - Politique de Confidentialité, Conditions & Remboursement",
    headerBadge: "Coffre AES-256 Web & Android",
    navHome: "← Retour à l'Accueil",
    navFeatures: "Fonctionnalités",
    navSecurity: "Sécurité",
    navCompare: "Comparatif",
    navUseCases: "Cas d'usage",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Télécharger sur Google Play",
    navPricing: "Tarifs",
    navGuide: "Guide Android",
    navFaq: "FAQ",
    navPrivacy: "Confidentialité",
    navReleaseNotes: "Notes de version",
    navTerms: "Conditions & Remboursement",
    btnChromeStore: "Ajouter à Chrome",
    mainTitle: "Politique de Confidentialité, Conditions d'Utilisation & Remboursement",
    lastUpdated: "Dernière mise à jour : 3 décembre 2026 | Date d'effet : 3 décembre 2026",
    
    secPrivacyTitle: "1. Politique de Confidentialité (Privacy Policy)",
    zkTitle: "1.1 Architecture de Sécurité et Confidentialité Absolue (Zero-Knowledge)",
    zkP1: "HiddenData ('le Logiciel') est une solution de coffre-fort multimédia conçue selon une architecture Zero-Knowledge pour garantir une confidentialité absolue.",
    zkP2: "Le Logiciel utilise le chiffrement authentifié AES-256-GCM standard et la dérivation de clé PBKDF2-HMAC-SHA256. Votre mot de passe maître, vos clés et vos fichiers bruts sont traités exclusivement dans la mémoire volatile (RAM) de votre appareil local et ne sont jamais transmis à des serveurs. En tant qu'architecture Zero-Knowledge, aucune porte dérobée n'existe et seul le titulaire du mot de passe maître peut déchiffrer les données.",
    
    gdriveTitle: "1.2 Utilisation de l'API Google Drive & Respect des Règles 'Limited Use'",
    gdriveP1: "HiddenData utilise l'API REST Google Drive uniquement pour la sauvegarde cloud et la synchronisation entre l'extension PC et l'application mobile Android.",
    gdriveP2: "Nous respectons rigoureusement la politique de données utilisateur des services API Google, y compris les exigences d'utilisation limitée (Limited Use) :",
    gdriveLi1: "Principe du moindre privilège : Nous ne demandons que les portées strictement nécessaires : 'https://www.googleapis.com/auth/drive.file' (accès aux fichiers chiffrés .enc et dossiers du coffre-fort créés par l'utilisateur) et 'https://www.googleapis.com/auth/drive.appdata' (synchronisation sécurisée, dans le dossier isolé appDataFolder, de la configuration maîtresse .hiddendata_vault_config.json et des preuves de licence Pro .hiddendata_pro_proof_polar.json et .hiddendata_pro_proof_play.json).",
    gdriveLi2: "Aucun accès à vos autres fichiers : Le Logiciel ne peut en aucun cas consulter ou modifier vos autres documents ou photos sur Google Drive.",
    gdriveLi3: "Ni revente ni entraînement d'IA : Les données Google ne sont jamais vendues à des tiers ni utilisées pour entraîner des modèles d'intelligence artificielle.",
    
    permsTitle: "1.3 Permissions de l'Extension Chrome",
    permsIntro: "L'extension PC Chrome ne requiert que les autorisations strictement indispensables :",
    permSidePanel: "sidePanel : Affiche le volet latéral pour consulter votre coffre sans interrompre votre navigation.",
    permStorage: "storage : Enregistre localement vos préférences, le hachage de vérification de sécurité et l'état de la vérification de la licence Pro (la preuve du prestataire de paiement et un hachage à sens unique de votre compte Google).",
    permIdentity: "identity : Assure une authentification OAuth2 sécurisée lors de la connexion à Google Drive.",
    permActiveTab: "activeTab : Permet l'importation sécurisée d'images par glisser-déposer vers le coffre chiffré.",
    
    dataRetentionTitle: "1.4 Conservation & Suppression des Données",
    dataRetentionP: "Aucune donnée n'étant stockée sur nos serveurs, la suppression de vos données est entièrement sous votre contrôle. En supprimant votre dossier local ou le dossier HiddenData_Vault sur Google Drive, vos données sont définitivement détruites. Toutefois, la configuration maîtresse et les preuves de licence Pro conservées dans l'espace masqué réservé à l'application (appDataFolder) de votre Google Drive ne sont pas supprimées par la suppression du dossier HiddenData_Vault ; pour les supprimer, effacez les données d'application masquées de HiddenData ou déconnectez l'application dans les paramètres de Google Drive (Gérer les applications).",

    secTermsTitle: "2. Conditions d'Utilisation & Politique de Remboursement",
    termsAcceptTitle: "2.1 Acceptation des Conditions",
    termsAcceptP: "En téléchargeant ou en utilisant HiddenData, vous acceptez les présentes conditions.",
    
    disclaimerTitle: "2.2 Avertissement de Non-Récupération du Mot de Passe Maître",
    disclaimerWarning: "⚠️ AVERTISSEMENT CRUCIAL : HiddenData applique un chiffrement Zero-Knowledge absolu. En cas de perte de votre mot de passe maître, il n'existe techniquement AUCUNE porte dérobée ni possibilité de récupération. Vous êtes seul responsable de la conservation de votre mot de passe.",
    
    licenseTitle: "2.3 Licence Pro à Vie",
    licenseP1: "HiddenData Pro est proposé en achat unique avec licence à vie (Lifetime License), sans abonnement récurrent.",
    licenseP2: "Après le paiement unique via Polar (extension Chrome sur PC) ou Google Play (application Android), le prestataire de paiement confirme l'achat et Pro est activé, sur PC comme sur Android, pour le compte Google connecté. Pour un achat Polar, l'e-mail d'achat doit correspondre à ce compte Google ; un achat Google Play est lié à votre compte Google au moment du paiement. Une connexion Google est requise avant le paiement. Pro est revérifié tous les 7 jours ; hors connexion, il reste actif jusqu'à 30 jours après la dernière vérification réussie, et il est désactivé à la déconnexion.",
    licenseVerifyP: "Informations transmises aux prestataires de paiement : lorsque vous démarrez un achat dans l'extension Chrome, l'e-mail de votre compte Google est ajouté à l'adresse de la page de paiement Polar afin de préremplir l'e-mail d'achat. Pour confirmer un achat Polar, l'extension Chrome envoie à Polar la clé de licence et l'identifiant d'organisation Polar de HiddenData ; lors de l'activation d'une clé, elle envoie aussi une étiquette d'activation contenant les 12 premiers caractères d'un hachage à sens unique (SHA-256) de l'e-mail de votre compte Google. Les vérifications suivantes envoient la clé de licence, l'identifiant d'organisation et l'identifiant d'activation. De même, pour confirmer un achat Polar, l'application Android envoie à Polar la clé de licence et l'identifiant d'organisation Polar de HiddenData ; lors de l'activation d'une clé, elle envoie aussi une étiquette d'activation contenant les 12 premiers caractères d'un hachage à sens unique (SHA-256) de l'e-mail de votre compte Google, et les vérifications suivantes envoient la clé de licence, l'identifiant d'organisation et l'identifiant d'activation. Dans l'extension Chrome comme dans l'application Android, l'e-mail de l'acheteur renvoyé par Polar est uniquement comparé, sur votre appareil, au compte Google connecté et n'est pas conservé. L'application Android transmet également à Google Play un hachage à sens unique de l'e-mail de votre compte Google comme identifiant de compte de l'achat. Les fichiers de preuve conservés dans votre Google Drive contiennent également ce hachage à sens unique. Ces informations servent uniquement à confirmer votre achat ; HiddenData n'exploite aucun serveur qui les reçoive.",
    
    refundTitle: "2.4 Garantie de Remboursement de 14 Jours (Polar)",
    refundP1: "Nous respectons pleinement les normes de protection des consommateurs de Polar (Merchant of Record).",
    refundP2: "Si un problème technique empêche l'utilisation du logiciel dans les 14 jours suivant l'achat, vous pouvez demander un remboursement intégral.",
    refundLi1: "Procédure : Envoyez votre numéro de commande et adresse e-mail à support@hiddendata.app.",
    refundLi2: "Restrictions : L'oubli du mot de passe maître ne constitue pas un défaut du logiciel et n'ouvre pas droit au remboursement.",
    
    contactTitle: "2.5 Contact & Support",
    contactP: "Pour toute question technique ou relative à votre licence, contactez-nous :",
    contactEmail: "E-mail de support officiel : support@hiddendata.app",
    
    footerTerms: "Conditions & Remboursement",
    footerPrivacy: "Politique de Confidentialité",
    footerCopyright: "© 2026 HiddenData Team. Tous droits réservés."
  },

  pt_BR: {
    pageTitle: "HiddenData - Política de Privacidade, Termos & Reembolso",
    headerBadge: "Cofre AES-256 Web & Android",
    navHome: "← Voltar ao Início",
    navFeatures: "Recursos",
    navSecurity: "Segurança",
    navCompare: "Comparação",
    navUseCases: "Casos de Uso",
    navGooglePlay: "Google Play",
    btnGooglePlay: "Baixar no Google Play",
    navPricing: "Planos",
    navGuide: "Guia Android",
    navFaq: "Dúvidas",
    navPrivacy: "Privacidade",
    navReleaseNotes: "Notas de lançamento",
    navTerms: "Termos & Reembolso",
    btnChromeStore: "Adicionar ao Chrome",
    mainTitle: "Política de Privacidade, Termos de Serviço & Reembolso",
    lastUpdated: "Última atualização: 3 de dezembro de 2026 | Data de vigência: 3 de dezembro de 2026",
    
    secPrivacyTitle: "1. Política de Privacidade (Privacy Policy)",
    zkTitle: "1.1 Princípios de Segurança e Total Privacidade (Zero-Knowledge)",
    zkP1: "O HiddenData ('o Software') é uma solução de cofre de mídia criptografado projetada com arquitetura Zero-Knowledge para assegurar privacidade irrestrita.",
    zkP2: "O Software emprega criptografia autenticada padrão AES-256-GCM e derivação de chave PBKDF2-HMAC-SHA256. Sua senha mestra, chaves e arquivos originais são processados exclusivamente na memória RAM local e nunca são enviados aos nossos servidores. Como uma arquitetura de conhecimento zero (Zero-Knowledge), não existem portas dos fundos e apenas o detentor das credenciais mestras pode descriptografar os dados.",
    
    gdriveTitle: "1.2 Uso da Google Drive API & Conformidade com Requisitos de Uso Limitado",
    gdriveP1: "O HiddenData utiliza a API do Google Drive exclusivamente para backup na nuvem e sincronização entre a extensão para PC e o aplicativo móvel Android.",
    gdriveP2: "Cumprimos rigorosamente a Política de Dados de Usuário dos Serviços de API do Google e as exigências de Uso Limitado (Limited Use):",
    gdriveLi1: "Princípio do menor privilégio: Solicitamos apenas os escopos estritamente necessários: 'https://www.googleapis.com/auth/drive.file' (acesso aos arquivos criptografados .enc e pastas do cofre criados pelo usuário) e 'https://www.googleapis.com/auth/drive.appdata' (sincronização segura, na pasta isolada appDataFolder, da configuração mestra .hiddendata_vault_config.json e dos arquivos de prova da licença Pro .hiddendata_pro_proof_polar.json e .hiddendata_pro_proof_play.json).",
    gdriveLi2: "Sem acesso a outros arquivos: O Software não possui permissão para ler ou modificar qualquer outro documento ou foto do seu Google Drive.",
    gdriveLi3: "Sem venda a terceiros ou treinamento de IA: Dados do Google nunca são vendidos ou compartilhados com corretores de anúncios, nem usados para treinar Inteligência Artificial (IA).",
    
    permsTitle: "1.3 Permissões da Extensão Chrome",
    permsIntro: "A extensão para PC Chrome solicita apenas permissões estritamente necessárias:",
    permSidePanel: "sidePanel: Fornece a interface do painel lateral para acessar o cofre enquanto navega.",
    permStorage: "storage: Armazena com segurança no navegador preferências locais, o hash de verificação de segurança e o estado da verificação da licença Pro (a prova do provedor de pagamento e um hash unidirecional da sua conta Google).",
    permIdentity: "identity: Permite autenticação OAuth2 segura para conexão com o Google Drive e sincronização Pro.",
    permActiveTab: "activeTab: Permite arrastar e soltar imagens web com segurança diretamente para o cofre criptografado.",
    
    dataRetentionTitle: "1.4 Retenção e Exclusão de Dados",
    dataRetentionP: "Como não guardamos dados de usuários em servidores remotos, a exclusão dos dados fica 100% em suas mãos. Ao apagar sua pasta local ou a pasta HiddenData_Vault no Google Drive, seus dados são permanentemente destruídos. No entanto, o arquivo de configuração mestra e os arquivos de prova da licença Pro guardados no espaço oculto exclusivo do app (appDataFolder) do seu Google Drive não são removidos ao apagar a pasta HiddenData_Vault; para removê-los, exclua os dados ocultos do HiddenData ou desconecte o app nas configurações do Google Drive (Gerenciar apps).",

    secTermsTitle: "2. Termos de Serviço & Política de Reembolso",
    termsAcceptTitle: "2.1 Aceitação dos Termos",
    termsAcceptP: "Ao baixar, instalar ou utilizar o HiddenData, você concorda com estes Termos de Serviço.",
    
    disclaimerTitle: "2.2 Aviso de Impossibilidade de Recuperação da Senha Mestra (Zero-Knowledge)",
    disclaimerWarning: "⚠️ AVISO CRÍTICO: O HiddenData adota criptografia Zero-Knowledge estrita. Se você esquecer sua senha mestra, tecnicamente NÃO existe nenhuma porta dos fundos ou método de recuperação. A guarda da sua senha é de sua inteira responsabilidade.",
    
    licenseTitle: "2.3 Licença Pro Vitalícia",
    licenseP1: "O HiddenData Pro é oferecido como pagamento único com licença vitalícia (Lifetime License), sem cobranças de assinatura periódica.",
    licenseP2: "Após concluir o pagamento único pela Polar (extensão do Chrome no PC) ou pelo Google Play (app Android), o provedor de pagamento confirma a compra e o Pro é liberado, no PC e no Android, para a conta Google conectada. Em uma compra pela Polar, o e-mail da compra deve ser o mesmo dessa conta Google; uma compra pelo Google Play fica vinculada à sua conta Google no pagamento. É necessário entrar com o Google antes de pagar. O Pro é reverificado a cada 7 dias; sem conexão, continua ativo por até 30 dias após a última verificação bem-sucedida, e é desativado ao sair da conta.",
    licenseVerifyP: "Informações enviadas aos provedores de pagamento: ao iniciar uma compra na extensão do Chrome, o e-mail da sua conta Google é incluído no endereço da página de pagamento da Polar para preencher previamente o e-mail da compra. Para confirmar uma compra pela Polar, a extensão do Chrome envia à Polar a chave de licença e o ID de organização da Polar do HiddenData; ao ativar uma chave, envia também um rótulo de ativação com os primeiros 12 caracteres de um hash unidirecional (SHA-256) do e-mail da sua conta Google. As verificações seguintes enviam a chave de licença, o ID de organização e o ID de ativação. Da mesma forma, para confirmar uma compra pela Polar, o app Android envia à Polar a chave de licença e o ID de organização da Polar do HiddenData; ao ativar uma chave, envia também um rótulo de ativação com os primeiros 12 caracteres de um hash unidirecional (SHA-256) do e-mail da sua conta Google, e as verificações seguintes enviam a chave de licença, o ID de organização e o ID de ativação. Tanto na extensão do Chrome quanto no app Android, o e-mail do comprador devolvido pela Polar é apenas comparado, no seu dispositivo, com a conta Google conectada e não é armazenado. O app Android também entrega ao Google Play um hash unidirecional do e-mail da sua conta Google como identificador de conta da compra. Os arquivos de prova guardados no seu Google Drive também contêm esse hash unidirecional. Essas informações servem apenas para confirmar a compra; o HiddenData não opera nenhum servidor que as receba.",
    
    refundTitle: "2.4 Garantia de Reembolso de 14 Dias (Polar)",
    refundP1: "Seguimos integralmente as diretrizes de proteção ao consumidor da Polar (Merchant of Record).",
    refundP2: "Se houver defeito técnico que impeça o funcionamento ou se não estiver satisfeito em até 14 dias após a compra, você poderá solicitar o reembolso integral.",
    refundLi1: "Como solicitar: Envie seu número de pedido (Order ID) e e-mail da compra para support@hiddendata.app.",
    refundLi2: "Restrições: O esquecimento da senha mestra não constitui defeito do software e não qualifica para reembolso.",
    
    contactTitle: "2.5 Suporte do Desenvolvedor & Contato",
    contactP: "Para dúvidas ou suporte, entre em contato pelo e-mail:",
    contactEmail: "E-mail de suporte oficial: support@hiddendata.app",
    
    footerTerms: "Termos & Reembolso",
    footerPrivacy: "Política de Privacidade",
    footerCopyright: "© 2026 HiddenData Team. Todos os direitos reservados."
  }
};
