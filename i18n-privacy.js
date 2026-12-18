/**
 * HiddenData Official Website - Privacy & Terms Page I18N Dictionary
 * 8 Supported Languages: ko, en, ja, zh_TW, es, de, fr, pt_BR
 */

export const PRIVACY_I18N = {
  ko: {
    pageTitle: "HiddenData - 개인정보처리방침 및 이용약관 / 환불 정책",
    headerBadge: "Android + Chrome 암호화 금고",
    navHome: "← 홈으로 돌아가기",
    navFeatures: "기능 소개",
    navSecurity: "보안",
    navCompare: "비교",
    navUseCases: "활용 사례",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome 웹스토어",
    btnGooglePlay: "Google Play에서 설치",
    navPricing: "요금제",
    navGuide: "Android 연동 가이드",
    navFaq: "FAQ",
    navPrivacy: "개인정보처리방침",
    navReleaseNotes: "릴리즈 노트",
    navTerms: "이용약관 및 환불 정책",
    btnChromeStore: "Chrome 웹스토어에서 설치",
    mainTitle: "개인정보처리방침 및 이용약관",
    lastUpdated: "최종 업데이트: 2026년 12월 7일 | 시행일자: 2026년 12월 7일",
    
    // Privacy Policy Section
    secPrivacyTitle: "1. 개인정보처리방침 (Privacy Policy)",
    zkTitle: "1.1 나만 열 수 있는 완전 비공개 보안(Zero-Knowledge) 원칙",
    zkP1: "HiddenData(이하 '당사' 또는 '본 소프트웨어')는 강력한 클라이언트 사이드 데이터 프라이버시를 제공하기 위해 설계된 독립형 완전 비공개(Zero-Knowledge) 보안 미디어 금고 솔루션입니다.",
    zkP2: "본 소프트웨어는 AES-256-GCM 인증 암호화와 PBKDF2-HMAC-SHA256 키 유도 함수를 사용합니다. 사용자의 마스터 비밀번호와 파일 평문은 사용자 기기에서 처리되며, 당사 서버로 전송되거나 보관되지 않습니다(당사는 이를 수신하는 서버를 운영하지 않습니다). 사진·GIF·영상을 보는 동안에는 기기 메모리에서 복호화되며, 복호화된 사본을 직접 저장하면 그 사본이 기기에 기록됩니다. Android 에서 파일을 다른 앱으로 열거나 앱 안 스트리밍 재생이 불가능한 경우, 복호화된 임시 사본이 앱 캐시 영역에 기록되며, 재생 종료·금고 잠금·앱 전환·화면 꺼짐 시 삭제됩니다. 암호화 키는 감싸진(암호화된) 형태의 KeySlot 으로만 저장되며, 사용자 기기에, 그리고 Google 로 로그인한 경우 사용자 본인 Google Drive 의 숨김 앱 폴더에 보관됩니다. 클라이언트 사이드 영지식(Zero-Knowledge) 구조이므로 관리자 복구 키나 백도어가 존재하지 않으며, 마스터 비밀번호를 보유한 사용자 본인만 데이터를 복호화할 수 있습니다.",
    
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

    analyticsTitle: "1.5 웹사이트 분석, 쿠키 및 캘리포니아 개인정보 권리 (CCPA/CPRA)",
    analyticsP1: "HiddenData Chrome 확장 프로그램 및 Android 애플리케이션은 원격 서버에 사용자 데이터를 저장하지 않는 엄격한 영지식(Zero-Knowledge) 아키텍처로 동작하지만, 공식 웹사이트(hiddendata.app)는 사이트 성능과 사용자 경험을 개선하기 위한 목적으로만 Google Analytics 4(GA4)를 사용하여 익명화된 트래픽 지표(페이지 조회수, 브라우저 유형, 대략적인 지역 등)를 수집합니다. 이러한 분석 도구는 표준 쿠키 또는 유사 식별자를 사용하며 귀하의 암호화된 금고나 Google 계정 자격 증명과는 절대 연결되지 않습니다.",
    analyticsLi1: "개인정보 판매 및 공유 금지: 캘리포니아 소비자 개인정보 보호법(CCPA/CPRA) 및 기타 적용 가능한 미국 주 개인정보 보호법에 따라, HiddenData는 교차 맥락 맞춤형 광고를 위해 제3자에게 귀하의 개인정보를 판매, 임대 또는 공유하지 않습니다.",
    analyticsLi2: "개인정보 열람·삭제 요청: 지원 문의 내역이나 서신 기록에 대한 열람 또는 삭제 권리는 support@hiddendata.app 으로 연락하여 행사하실 수 있습니다.",

    childrenTitle: "1.6 아동의 개인정보 보호 (COPPA 준수)",
    childrenP: "HiddenData는 만 13세 미만(유럽경제지역의 경우 만 16세 미만)의 아동을 대상으로 하지 않으며, 고의로 해당 연령 미만 아동의 개인정보를 수집하지 않습니다. 만 13세 미만인 경우 본 소프트웨어를 사용하거나 당사에 어떠한 개인정보도 제출하지 마시기 바랍니다.",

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
    
    refundTitle: "2.4 환불 정책 (Polar & Google Play)",
    refundP1: "당사는 Polar(공식 상거래 대행사, Merchant of Record)의 표준 소비자 보호 규정을 완벽하게 준수합니다.",
    refundP2: "디지털 소프트웨어 라이선스의 특성상 결제 즉시 기능이 활성화되지만, 결제일로부터 14일 이내에 기술적 결함으로 인해 소프트웨어의 정상적인 구동이 불가능하거나 서비스에 만족하지 못하신 경우 전액 환불을 요청하실 수 있습니다.",
    refundLi1: "환불 요청 방법: 주문 번호(Order ID) 및 결제 시 입력하신 이메일 주소를 기재하여 공식 고객지원팀(support@hiddendata.app)으로 문의해 주시면 영업일 기준 24~48시간 이내에 확인 후 환불 처리를 도와드립니다.",
    refundLi2: "환불 제한 사항: 마스터 비밀번호 분실로 인한 본인 데이터 열람 불가 사유 등 소프트웨어 자체의 결함이 아닌 사용자의 관리 부주의로 인한 사유는 디지털 콘텐츠 특성상 환불이 제한될 수 있습니다.",
    refundLi3: "Google Play 결제: Android에서 Google Play 스토어를 통해 이루어진 결제는 Google Play의 표준 환불 정책 및 절차가 적용됩니다. Android 결제 환불 요청은 Google Play 내 공식 환불 절차를 따르시거나, Google Play 주문 번호(GPA.xxxx-...)를 기재하여 당사로 문의해 주시면 안내해 드립니다.",
    
    contactTitle: "2.5 개발자 문의 및 고객지원",
    contactP: "소프트웨어 사용 중 기술적 문제, 라이선스 활성화 오류, 또는 제안 사항이 있으신 경우 언제든지 아래의 공식 창구로 문의해 주시기 바랍니다.",
    contactEmail: "공식 고객지원 이메일: support@hiddendata.app",

    warrantyTitle: "2.6 보증의 부인 (\"있는 그대로\" 제공)",
    warrantyP: "본 소프트웨어는 상품성, 특정 목적에의 적합성, 소유권 또는 비침해에 대한 묵시적 보증을 포함하되 이에 국한되지 않는 어떠한 종류의 명시적 또는 묵시적 보증 없이 \"있는 그대로(AS-IS)\" 및 \"이용 가능한 상태(AS-AVAILABLE)\"로 제공됩니다. 당사는 본 소프트웨어가 중단이나 오류 없이 작동하거나 기기 수준의 악성코드, 운영체제 장애, 브라우저 업데이트 또는 제3자 클라우드 서비스 장애(Google Drive 포함)로부터 완전히 자유로움을 보증하지 않습니다. 귀하는 본 소프트웨어의 사용 및 암호화된 파일의 보관에 따른 모든 위험을 단독으로 부담함을 인정하며, 중요 파일과 마스터 비밀번호의 독립적인 백업을 유지할 전적인 책임은 귀하에게 있습니다.",

    liabilityTitle: "2.7 책임의 제한",
    liabilityP1: "관련 법률이 허용하는 최대 범위 내에서, HiddenData, 그 개발자 또는 계열사는 본 소프트웨어의 사용 또는 사용 불능으로 인해 발생하거나 이와 관련된 데이터 손실, 미디어 파일 손실, 일실이익 또는 영업 중단을 포함하되 이에 국한되지 않는 일체의 간접적, 부수적, 특별, 결과적 또는 징벌적 손해(마스터 비밀번호 분실이나 로컬 브라우저/앱 데이터 삭제로 인한 영구적인 데이터 접근 불가 포함)에 대해 어떠한 경우에도 책임을 지지 않습니다.",
    liabilityP2: "어떠한 경우에도 본 약관 또는 본 소프트웨어와 관련하여 발생하는 모든 청구에 대한 당사의 총 누적 책임 한도는 귀하가 Pro 평생 라이선스 구매를 위해 실제로 지급한 금액($8.99 USD)을 초과하지 않으며, 무료 버전을 사용하는 경우 미화 0달러($0.00)로 제한됩니다.",

    exportTitle: "2.8 수출 통제 및 경제 제재 준수",
    exportP: "본 소프트웨어는 강력한 암호화 알고리즘(AES-256-GCM)을 사용하며 미국 및 기타 관할권의 수출 통제 및 경제 제재 법률의 적용을 받을 수 있습니다. 귀하는 미국의 포괄적 무역 금수 조치 대상 국가 또는 지역에 소재하거나, 그 통제 하에 있거나, 그 국민 또는 거주자가 아니며, 미국 정부의 제한 대상자 목록에 등재되어 있지 않음을 진술하고 보증합니다. 귀하는 관련 수출 법률을 위반하여 본 소프트웨어를 수출, 재수출 또는 배포하지 않을 것에 동의합니다.",

    governingLawTitle: "2.9 준거법 및 분쟁 해결",
    governingLawP: "본 이용약관 및 본 소프트웨어와 관련하여 발생하는 모든 분쟁이나 청구는 국제사법 원칙을 배제하고 대한민국 법률에 따라 규율되고 해석됩니다. 당사 지원팀(support@hiddendata.app)을 통해 원만하게 해결되지 않는 모든 분쟁은 대한민국 관할 법원의 전속 관할에 따릅니다. 관련 법률이 허용하는 최대 범위 내에서, 귀하는 모든 분쟁 해결 절차가 집단 소송, 병합 소송 또는 대표 소송이 아닌 개별적인 소송으로만 진행된다는 데 동의합니다.",

    translationNotice: "참고: 본 문서의 번역본과 영문본 사이에 불일치나 상충이 발생하는 경우 영문본이 우선합니다.",
    
    footerTerms: "이용약관 및 환불 정책",
    footerPrivacy: "개인정보처리방침",
    footerChromeStore: "Chrome 웹스토어",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  en: {
    pageTitle: "HiddenData - Privacy Policy, Terms of Service & Refund Policy",
    headerBadge: "Android + Chrome Encrypted Vault",
    navHome: "← Back to Home",
    navFeatures: "Features",
    navSecurity: "Security",
    navCompare: "Compare",
    navUseCases: "Use Cases",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome Web Store",
    btnGooglePlay: "Get on Google Play",
    navPricing: "Pricing",
    navGuide: "Android Guide",
    navFaq: "FAQ",
    navPrivacy: "Privacy Policy",
    navReleaseNotes: "Release Notes",
    navTerms: "Terms & Refund Policy",
    btnChromeStore: "Add to Chrome",
    mainTitle: "Privacy Policy, Terms of Service & Refund Policy",
    lastUpdated: "Last Updated: December 7, 2026 | Effective Date: December 7, 2026",
    
    secPrivacyTitle: "1. Privacy Policy",
    zkTitle: "1.1 Zero-Knowledge Security Architecture Principles",
    zkP1: "HiddenData ('we', 'us', or 'the Software') is an independent zero-knowledge encrypted media vault studio engineered to provide strong client-side data privacy.",
    zkP2: "The Software employs AES-256-GCM authenticated encryption and PBKDF2-HMAC-SHA256 key derivation. Your master password and the plaintext of your files are processed on your device and are never transmitted to or stored on our servers (HiddenData operates no server that receives them). While you view photos, GIFs and videos they are decrypted in your device's memory; if you save a decrypted copy, that copy is written to your device. On Android, if you open a file in another app or in-app streaming playback is not possible, a temporary decrypted copy is written to the app's cache area and is deleted when playback ends, the vault is locked, you switch apps, or the screen turns off. Your encryption key is stored only in wrapped (encrypted) form, as a KeySlot, on your device and, if you sign in with Google, in the hidden app folder of your own Google Drive. As a client-side zero-knowledge architecture, no backdoor keys exist, so only the holder of the master password can decrypt the data.",
    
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

    analyticsTitle: "1.5 Website Analytics, Cookies & California Privacy Rights (CCPA/CPRA)",
    analyticsP1: "While the HiddenData Chrome Extension and Android Application operate on a strict zero-knowledge architecture with no remote user data storage, our official website (hiddendata.app) utilizes Google Analytics 4 (GA4) to collect anonymized traffic metrics (such as page views, browser type, and general geographic region) solely to improve site performance and user experience. These analytics rely on standard cookies or similar identifiers and are never linked to your encrypted vaults or Google account credentials.",
    analyticsLi1: "No Sale or Sharing of Personal Information: In compliance with the California Consumer Privacy Act (CCPA/CPRA) and other applicable U.S. state privacy laws, HiddenData does not sell, rent, or share your personal information with third parties for cross-context behavioral advertising.",
    analyticsLi2: "Privacy Requests: You may exercise your rights to access or request deletion of any support correspondence or inquiry records by contacting us at support@hiddendata.app.",

    childrenTitle: "1.6 Children's Privacy (COPPA Compliance)",
    childrenP: "HiddenData is not directed to, and does not knowingly collect personal information from, children under the age of 13 (or under the age of 16 in the European Economic Area). If you are under 13, please do not use the Software or submit any personal information to us.",

    secTermsTitle: "2. Terms of Service & Refund Policy",
    termsAcceptTitle: "2.1 Agreement to Terms",
    termsAcceptP: "By downloading, installing, or using the HiddenData PC Chrome extension or Android mobile application, you agree to be bound by these Terms of Service. If you do not agree, do not use the Software.",
    
    disclaimerTitle: "2.2 Master Password Non-Recoverability Warning (Zero-Knowledge)",
    disclaimerWarning: "⚠️ CRITICAL WARNING: HiddenData implements client-side Zero-Knowledge encryption. If you lose your master password, there is NO backdoor and NO recovery mechanism. Neither the developer nor any third party can restore your password or recover your data. You are solely responsible for securing your master password.",
    
    licenseTitle: "2.3 Pro Lifetime License Terms",
    licenseP1: "HiddenData Pro is sold as a one-time purchase Lifetime License with zero recurring subscription fees.",
    licenseP2: "After you complete a one-time payment through Polar (our official Merchant of Record) in the PC Chrome Extension, or through Google Play in the Android app, the payment provider confirms the purchase and Pro is unlocked for the Google account you are signed in with, on both PC and Android. A Polar purchase requires the purchase e-mail to match your signed-in Google account; a Google Play purchase is bound to your Google account at checkout. You must sign in with Google before paying. Pro is re-checked every 7 days; offline, it stays active for up to 30 days after the last successful check, and signing out turns it off.",
    licenseVerifyP: "Information sent to payment providers: When you start a purchase in the Chrome Extension, your Google account e-mail is added to the Polar checkout page address to pre-fill the purchase e-mail. To confirm a Polar purchase, the Chrome Extension sends Polar the license key and HiddenData's Polar organization ID; when activating a key it also sends an activation label that contains the first 12 characters of a one-way (SHA-256) hash of your Google account e-mail. Later checks send the license key, organization ID and activation ID. Likewise, to confirm a Polar purchase, the Android app sends Polar the license key and HiddenData's Polar organization ID; when activating a key it also sends an activation label that contains the first 12 characters of a one-way (SHA-256) hash of your Google account e-mail, and later checks send the license key, organization ID and activation ID. In both the Chrome Extension and the Android app, the purchaser e-mail that Polar returns is only compared, on your device, with your signed-in Google account and is not stored. The Android app also gives Google Play a one-way hash of your Google account e-mail as the account identifier of your purchase. The proof files kept in your Google Drive also contain this one-way hash. These values are used only to confirm your purchase; HiddenData does not operate a server that receives them.",
    
    refundTitle: "2.4 Refund Policy (Polar & Google Play)",
    refundP1: "We comply fully with the consumer protection standards of Polar (Merchant of Record).",
    refundP2: "Although digital licenses are delivered and activated immediately, if you experience technical defects preventing software operation or are dissatisfied within 14 days of purchase, you may request a full refund.",
    refundLi1: "How to Request a Refund: Email our official support team at support@hiddendata.app with your Order ID and purchase email address. We review and process valid refunds within 24–48 business hours.",
    refundLi2: "Limitations: Refunds may be denied if the request is due to user negligence (such as forgotten master passwords) rather than defects in the software itself.",
    refundLi3: "Google Play Purchases: Purchases made through the Google Play Store on Android are subject to Google Play’s standard refund policies and procedures. For Android refund requests, please follow the official refund process within Google Play or contact us with your Google Play Order Number (GPA.xxxx-...) for assistance.",
    
    contactTitle: "2.5 Developer Support & Contact Information",
    contactP: "For technical inquiries, license troubleshooting, or feature suggestions, please contact:",
    contactEmail: "Official Support Email: support@hiddendata.app",

    warrantyTitle: "2.6 Disclaimer of Warranties (\"AS-IS\")",
    warrantyP: "THE SOFTWARE IS PROVIDED ON AN \"AS-IS\" AND \"AS-AVAILABLE\" BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SOFTWARE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY IMMUNE TO DEVICE-LEVEL MALWARE, OPERATING SYSTEM FAILURES, BROWSER UPDATES, OR THIRD-PARTY CLOUD SERVICE OUTAGES (INCLUDING GOOGLE DRIVE). YOU ACKNOWLEDGE THAT YOU USE THE SOFTWARE AND STORE ENCRYPTED FILES AT YOUR OWN SOLE RISK, AND YOU ARE SOLELY RESPONSIBLE FOR MAINTAINING INDEPENDENT BACKUPS OF YOUR CRITICAL FILES AND MASTER PASSWORD.",

    liabilityTitle: "2.7 Limitation of Liability",
    liabilityP1: "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL HIDDENDATA, ITS DEVELOPERS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION LOSS OF DATA, LOSS OF MEDIA FILES, LOSS OF PROFITS, OR BUSINESS INTERRUPTION ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE SOFTWARE (INCLUDING PERMANENT DATA INACCESSIBILITY CAUSED BY A FORGOTTEN MASTER PASSWORD OR CLEARED LOCAL BROWSER/APP DATA).",
    liabilityP2: "IN NO EVENT SHALL OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE SOFTWARE EXCEED THE AMOUNT YOU ACTUALLY PAID FOR THE PRO LIFETIME LICENSE ($8.99 USD), OR ZERO DOLLARS ($0.00) IF YOU USE THE FREE VERSION.",

    exportTitle: "2.8 Export Control & Sanctions Compliance",
    exportP: "The Software utilizes strong cryptographic algorithms (AES-256-GCM) and may be subject to export control and economic sanctions laws of the United States and other jurisdictions. You represent and warrant that you are not located in, under the control of, or a national or resident of any country or region subject to comprehensive U.S. trade embargoes, nor listed on any U.S. government restricted party list. You agree not to export, re-export, or distribute the Software in violation of applicable export laws.",

    governingLawTitle: "2.9 Governing Law & Dispute Resolution",
    governingLawP: "These Terms of Service and any dispute or claim arising out of or related to the Software shall be governed by and construed in accordance with the laws of the Republic of Korea, without regard to its conflict of law principles. Any dispute that cannot be resolved amicably through our support team (support@hiddendata.app) shall be submitted to the exclusive jurisdiction of the competent courts of the Republic of Korea. To the fullest extent permitted by applicable law, you agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action.",

    translationNotice: "",
    
    footerTerms: "Terms & Refund Policy",
    footerPrivacy: "Privacy Policy",
    footerChromeStore: "Chrome Web Store",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  ja: {
    pageTitle: "HiddenData - プライバシーポリシー ＆ 利用規約・返金ポリシー",
    headerBadge: "Android + Chrome 暗号化金庫",
    navHome: "← ホームに戻る",
    navFeatures: "機能",
    navSecurity: "セキュリティ",
    navCompare: "他社比較",
    navUseCases: "活用事例",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome ウェブストア",
    btnGooglePlay: "Google Play で入手",
    navPricing: "料金プラン",
    navGuide: "Android連携ガイド",
    navFaq: "FAQ",
    navPrivacy: "プライバシーポリシー",
    navReleaseNotes: "リリースノート",
    navTerms: "利用規約と返金ポリシー",
    btnChromeStore: "Chrome に追加",
    mainTitle: "プライバシーポリシー ＆ 利用規約",
    lastUpdated: "最終更新日: 2026年12月7日 | 発効日: 2026年12月7日",
    
    secPrivacyTitle: "1. プライバシーポリシー (Privacy Policy)",
    zkTitle: "1.1 完全プライベート(Zero-Knowledge)セキュリティ原則",
    zkP1: "HiddenData（以下「当ソフトウェア」）は、強固なクライアント側データプライバシーを提供するために設計された独立型ゼロ知識暗号化メディア金庫です。",
    zkP2: "当ソフトウェアは AES-256-GCM 認証付き暗号化と PBKDF2-HMAC-SHA256 鍵導出関数を採用しています。お客様のマスターパスワードとファイルの平文はお客様の端末上で処理され、当社のサーバーに送信・保管されることはありません（当社はこれらを受信するサーバーを運営していません）。写真・GIF・動画を表示している間は端末のメモリ上で復号され、復号したコピーをご自身で保存した場合は、そのコピーが端末に書き込まれます。Android で他のアプリでファイルを開く場合や、アプリ内でのストリーミング再生ができない場合は、復号された一時コピーがアプリのキャッシュ領域に書き込まれ、再生の終了・金庫のロック・アプリの切り替え・画面の消灯時に削除されます。暗号化キーはラップされた（暗号化された）形式の KeySlot としてのみ保存され、お客様の端末に、また Google でサインインしている場合はお客様ご自身の Google ドライブの非表示アプリフォルダに保管されます。クライアント側ゼロ知識（Zero-Knowledge）設計によりバックドアキーは存在せず、マスターパスワードを保持する本人のみがデータを復号できます。",
    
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

    analyticsTitle: "1.5 ウェブサイト分析、Cookie およびカリフォルニア州プライバシー権 (CCPA/CPRA)",
    analyticsP1: "HiddenData Chrome拡張機能およびAndroidアプリケーションはリモートサーバーにユーザーデータを保存しない厳格なゼロ知識（Zero-Knowledge）アーキテクチャで動作しますが、公式ウェブサイト（hiddendata.app）ではサイトパフォーマンスとユーザー体験の向上のみを目的として、Google Analytics 4（GA4）により匿名化されたトラフィック指標（ページビュー、ブラウザ種別、大まかな地域等）を収集しています。これらの分析は標準的なCookieまたは類似の識別子を使用しますが、暗号化された保管庫やGoogleアカウント認証情報と紐づけられることは一切ありません。",
    analyticsLi1: "個人情報の販売・共有の禁止: カリフォルニア州消費者プライバシー法（CCPA/CPRA）およびその他適用される米国州プライバシー法に基づき、HiddenDataはクロスコンテキスト行動ターゲティング広告のために第三者へ個人情報を販売、貸与、または共有することはありません。",
    analyticsLi2: "プライバシー請求: サポート対応履歴やお問い合わせ記録へのアクセスまたは削除請求の権利は、support@hiddendata.app までご連絡いただくことで行使できます。",

    childrenTitle: "1.6 お子様のプライバシー (COPPA 準拠)",
    childrenP: "HiddenDataは13歳未満（欧州経済領域においては16歳未満）のお子様を対象としておらず、意図的に当該年齢未満のお子様から個人情報を収集することはありません。13歳未満の方は、当ソフトウェアを使用せず、いかなる個人情報も送信しないでください。",

    secTermsTitle: "2. 利用規約および返金ポリシー (Terms & Refund Policy)",
    termsAcceptTitle: "2.1 規約への同意",
    termsAcceptP: "HiddenDataをダウンロード、インストール、またはご利用いただくことで、本規約に同意したものとみなされます。",
    
    disclaimerTitle: "2.2 パスワード紛失に関する重要事項 (復元不可のご案内)",
    disclaimerWarning: "⚠️ 重要な警告: HiddenDataは開発者も解除できない完全非公開（Zero-Knowledge）暗号化を採用しているため、マスターパスワードを紛失した場合、データを復旧する手段（バックドア）は技術的に存在しません。パスワードの保管責任はお客様にあります。",
    
    licenseTitle: "2.3 Pro永久ライセンスの提供条件",
    licenseP1: "HiddenData Proは月額サブスクリプションではなく、1回のお支払いで永久に利用可能な買い切り型(Lifetime)ライセンスです。",
    licenseP2: "Polar（PC Chrome拡張機能）またはGoogle Play（Androidアプリ）で1回のお支払いを完了すると、決済事業者が購入を確認し、ログイン中のGoogleアカウントでPCとスマホの双方においてProが有効になります。Polarでの購入は購入時のメールアドレスがログイン中のGoogleアカウントと一致している必要があり、Google Playでの購入は決済時にそのGoogleアカウントに紐づけられます。お支払いはGoogleログイン後にのみ可能です。Proは7日ごとに再確認され、オフライン時は最後に確認できた時点から最大30日間維持され、ログアウトすると無効になります。",
    licenseVerifyP: "決済事業者に送信される情報: Chrome拡張機能で購入を開始すると、購入時のメールアドレスを自動入力するため、ログイン中のGoogleアカウントのメールアドレスがPolarの決済ページのアドレスに含まれます。Polarでの購入を確認する際、Chrome拡張機能はPolarにライセンスキーと当社のPolar組織IDを送信し、キーを有効化するときはGoogleアカウントのメールアドレスの一方向（SHA-256）ハッシュの先頭12文字を含む有効化ラベルも送信します。以降の確認では、ライセンスキー、組織ID、有効化番号を送信します。AndroidアプリもPolarでの購入を確認する際、Polarにライセンスキーと当社のPolar組織IDを送信し、キーを有効化するときはGoogleアカウントのメールアドレスの一方向（SHA-256）ハッシュの先頭12文字を含む有効化ラベルも送信します。以降の確認では、ライセンスキー、組織ID、有効化番号を送信します。Chrome拡張機能とAndroidアプリのいずれにおいても、Polarが返す購入者のメールアドレスは、端末内でログイン中のGoogleアカウントとの照合にのみ使用され、保存されません。また、AndroidアプリはGoogle Playには購入のアカウント識別値としてGoogleアカウントのメールアドレスの一方向ハッシュを渡します。Google Driveに保管される証拠ファイルにもこの一方向ハッシュが含まれます。これらの情報は購入の確認にのみ使用され、当社はこれらを受信するサーバーを運営していません。",
    
    refundTitle: "2.4 返金ポリシー (Polar ＆ Google Play)",
    refundP1: "当社は公式販売代行会社 Polar の消費者保護基準を遵守します。",
    refundP2: "デジタルライセンスの性質上、購入後即時に有効化されますが、技術的な不具合により正常に動作しない場合など、購入後14日以内であれば全額返金を申請いただけます。",
    refundLi1: "返金申請方法: 注文番号と購入時のメールアドレスを記載し、公式サポート(support@hiddendata.app)までご連絡ください。",
    refundLi2: "免責事項: パスワード紛失など、ソフトウェア自体の不具合によらない個人的な過失による場合は返金をお断りすることがあります。",
    refundLi3: "Google Play での購入: Android の Google Play ストアを通じて行われた購入には、Google Play の標準返金ポリシーおよび手続きが適用されます。Android 版の返金をご希望の場合は、Google Play 内の公式返金手続きをご利用いただくか、Google Play 注文番号（GPA.xxxx-...）を添えて当社までお問い合わせください。",
    
    contactTitle: "2.5 サポートおよびお問い合わせ",
    contactP: "技術的なご質問やライセンスに関するお問い合わせは下記までお気軽にご連絡ください。",
    contactEmail: "公式サポートメール: support@hiddendata.app",

    warrantyTitle: "2.6 保証の否認 (\"現状有姿 / AS-IS\")",
    warrantyP: "当ソフトウェアは、商品性、特定目的への適合性、権原または非侵害に関する黙示の保証を含め、明示または黙示を問わずいかなる種類の保証も伴わず、「現状有姿（AS-IS）」および「利用可能な状態（AS-AVAILABLE）」で提供されます。当社は、当ソフトウェアが中断なくエラーなしで動作すること、あるいは端末レベルのマルウェア、OS障害、ブラウザのアップデート、または第三者クラウドサービスの障害（Google Driveを含む）から完全に免れていることを保証しません。お客様は、自己の単独の責任とリスクにおいて当ソフトウェアを使用し暗号化ファイルを保管することを認め、重要ファイルおよびマスターパスワードの独立したバックアップを維持する全責任を負うものとします。",

    liabilityTitle: "2.7 責任の制限",
    liabilityP1: "適用法が許容する最大限の範囲において、HiddenData、その開発者または関連者は、当ソフトウェアの使用または使用不能に起因または関連して生じたデータ損失、メディアファイル損失、逸失利益、または事業中断（マスターパスワードの忘失やローカルブラウザ／アプリデータの消去による恒久的なデータアクセス不能を含む）を含め、いかなる間接的、付随的、特別、結果的または懲罰的損害についても一切責任を負いません。",
    liabilityP2: "いかなる場合においても、本規約または当ソフトウェアに起因または関連するすべての請求に対する当社の累積賠償責任総額は、お客様がPro永久ライセンスのために実際に支払った金額（$8.99 USD）を上限とし、無料版をご利用の場合は0ドル（$0.00）とします。",

    exportTitle: "2.8 輸出管理および経済制裁の遵守",
    exportP: "当ソフトウェアは強力な暗号化アルゴリズム（AES-256-GCM）を利用しており、米国およびその他管轄地域の輸出管理法および経済制裁法の対象となる場合があります。お客様は、米国の包括的貿易禁輸措置の対象国または地域に所在せず、その支配下になく、その国民または居住者ではなく、また米国政府の規制対象者リストに掲載されていないことを表明および保証します。お客様は適用される輸出法に違反して当ソフトウェアを輸出、再輸出または配布しないことに同意します。",

    governingLawTitle: "2.9 準拠法および紛争解決",
    governingLawP: "本利用規約および当ソフトウェアに起因または関連するあらゆる紛争や請求は、法の抵触に関する原則を適用することなく、大韓民国法に準拠し解釈されるものとします。当社サポートチーム（support@hiddendata.app）を通じて友好的に解決できない紛争は、大韓民国の管轄裁判所の専属的管轄に服するものとします。適用法が許容する最大限の範囲において、お客様はすべての紛争解決手続きが集団訴訟、併合訴訟、または代表訴訟ではなく、個別の手続きとしてのみ行われることに同意します。",

    translationNotice: "注記: 本書の翻訳版と英語版との間に相違または矛盾が生じた場合は、英語版が優先するものとします。",
    
    footerTerms: "利用規約と返金ポリシー",
    footerPrivacy: "プライバシーポリシー",
    footerChromeStore: "Chrome ウェブストア",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  zh_TW: {
    pageTitle: "HiddenData - 隱私權政策、服務條款與退款政策",
    headerBadge: "Android + Chrome 加密保險庫",
    navHome: "← 返回首頁",
    navFeatures: "功能特色",
    navSecurity: "安全架構",
    navCompare: "競品比較",
    navUseCases: "應用場景",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome 線上應用程式商店",
    btnGooglePlay: "前往 Google Play 下載",
    navPricing: "定價方案",
    navGuide: "Android 連動指南",
    navFaq: "常見問題",
    navPrivacy: "隱私權政策",
    navReleaseNotes: "版本更新紀錄",
    navTerms: "服務條款與退款政策",
    btnChromeStore: "加到 Chrome",
    mainTitle: "隱私權政策、服務條款與退款政策",
    lastUpdated: "最後更新日期：2026年12月7日 | 生效日期：2026年12月7日",
    
    secPrivacyTitle: "1. 隱私權政策 (Privacy Policy)",
    zkTitle: "1.1 客戶端零知識（Zero-Knowledge）安全架構原則",
    zkP1: "HiddenData（以下簡稱「本軟體」或「我們」）是一套旨在提供強大客戶端資料隱私保護的獨立零知識加密媒體金庫解決方案。",
    zkP2: "本軟體採用 AES-256-GCM 認證加密與 PBKDF2-HMAC-SHA256 金鑰衍生函數。您的主密碼與檔案明文僅在您的裝置上處理，絕不會傳送或儲存到我們的伺服器（HiddenData 沒有營運任何接收這些資料的伺服器）。檢視相片、GIF 與影片期間，內容會在裝置記憶體中解密；若您儲存解密後的副本，該副本會寫入您的裝置。在 Android 上，若您以其他應用程式開啟檔案，或無法在應用程式內串流播放，解密後的暫存副本會寫入應用程式的快取區，並於播放結束、保險庫鎖定、切換應用程式或螢幕關閉時刪除。您的加密金鑰僅以包裝（加密）後的 KeySlot 形式保存於您的裝置，並在您登入 Google 時保存於您自己 Google 雲端硬碟的隱藏應用程式資料夾。客戶端零知識（Zero-Knowledge）架構確保沒有任何後門金鑰，僅有掌握主密碼的使用者本人能解密資料。",
    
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

    analyticsTitle: "1.5 網站分析、Cookie 與加州隱私權 (CCPA/CPRA)",
    analyticsP1: "雖然 HiddenData Chrome 擴充功能與 Android 應用程式採用不在遠端伺服器儲存使用者資料的嚴格零知識（Zero-Knowledge）架構，但我們的官方網站（hiddendata.app）僅為改善網站效能與使用者體驗，而使用 Google Analytics 4（GA4）收集匿名化的流量指標（例如頁面瀏覽量、瀏覽器類型與大略地理區域）。這些分析工具仰賴標準 Cookie 或類似識別碼，且絕不會連結至您的加密金庫或 Google 帳號憑證。",
    analyticsLi1: "不販售或分享個人資訊：依據《加州消費者隱私法案》（CCPA/CPRA）及其他適用之美國州隱私權法律，HiddenData 不會為了跨情境行為廣告而向第三方販售、出租或分享您的個人資訊。",
    analyticsLi2: "隱私權請求：您可來信至 support@hiddendata.app 聯繫我們，就任何客服往來或諮詢紀錄行使查閱或請求刪除之權利。",

    childrenTitle: "1.6 兒童隱私權保護 (COPPA 合規)",
    childrenP: "HiddenData 並非針對未滿 13 歲（於歐洲經濟區為未滿 16 歲）之兒童設計，亦不會故意向該年齡層以下之兒童收集個人資訊。若您未滿 13 歲，請勿使用本軟體或向我們提交任何個人資訊。",

    secTermsTitle: "2. 服務條款與退款政策 (Terms & Refund Policy)",
    termsAcceptTitle: "2.1 同意條款",
    termsAcceptP: "下載、安裝或使用 HiddenData 軟體即表示您同意接受本服務條款。若您不同意，請勿使用本軟體。",
    
    disclaimerTitle: "2.2 主密碼遺失重要通知 (無法找回密碼之架構說明)",
    disclaimerWarning: "⚠️ 重要通知：HiddenData 採用連開發者也無法破解的完全隱私 (Zero-Knowledge) 架構。若您忘記主密碼，本軟體在技術上絕無任何後門可供重設。保管主密碼之責任由使用者自行承擔。",
    
    licenseTitle: "2.3 Pro 終身授權購買與條款",
    licenseP1: "HiddenData Pro 為單次購買的終身授權 (Lifetime License)，絕無每月定期訂閱費用。",
    licenseP2: "透過 Polar（PC Chrome 擴充功能）或 Google Play（Android 應用程式）完成單次付款後，由付款服務商確認購買，Pro 即會針對您登入的 Google 帳號，在電腦與手機兩端啟用。Polar 購買要求購買時的電子郵件與登入的 Google 帳號相同；Google Play 購買則在結帳時綁定該 Google 帳號。須先以 Google 登入才能付款。Pro 每 7 天重新確認一次；離線時，最後一次成功確認後最多維持 30 天；登出後即關閉。",
    licenseVerifyP: "傳送給付款服務商的資訊：在 Chrome 擴充功能中開始購買時，為預先填入購買電子郵件，登入的 Google 帳號電子郵件會附在 Polar 結帳頁面的網址中。確認 Polar 購買時，Chrome 擴充功能會向 Polar 傳送授權金鑰與我們的 Polar 組織 ID；啟用金鑰時，還會傳送包含 Google 帳號電子郵件單向（SHA-256）雜湊值前 12 個字元的啟用標籤。之後的確認則傳送授權金鑰、組織 ID 與啟用編號。Android 應用程式確認 Polar 購買時，同樣會向 Polar 傳送授權金鑰與我們的 Polar 組織 ID；啟用金鑰時，還會傳送包含 Google 帳號電子郵件單向（SHA-256）雜湊值前 12 個字元的啟用標籤；之後的確認則傳送授權金鑰、組織 ID 與啟用編號。無論是 Chrome 擴充功能還是 Android 應用程式，Polar 回傳的購買者電子郵件只會在您的裝置上與登入的 Google 帳號比對，不會被儲存。Android 應用程式亦會將 Google 帳號電子郵件的單向雜湊值作為購買的帳號識別值交給 Google Play。保存在 Google Drive 的證明檔也包含此單向雜湊值。這些資訊僅用於確認購買，我們並未營運接收這些資訊的伺服器。",
    
    refundTitle: "2.4 退款政策 (Polar & Google Play)",
    refundP1: "我們完全遵守 Polar 的全球消費者保護標準。",
    refundP2: "雖然數位產品於購買後即時交付，但若在購買日起 14 天內因軟體技術瑕疵導致無法正常使用，您可提出全額退款申請。",
    refundLi1: "退款申請管道：請檢附您的訂單編號 (Order ID) 與購買時的電子郵件信箱，來信至官方技術支援信箱 support@hiddendata.app。",
    refundLi2: "退款限制：因個人遺失主密碼導致無法解密檔案等人為疏失，非屬軟體瑕疵，數位授權恕無法受理退款。",
    refundLi3: "Google Play 購買項目：透過 Android 上之 Google Play 商店完成的購買適用 Google Play 的標準退款政策與程序。如需申請 Android 版退款，請依照 Google Play 內的官方退款流程辦理，或附上您的 Google Play 訂單編號（GPA.xxxx-...）聯繫我們尋求協助。",
    
    contactTitle: "2.5 客戶支援與聯絡方式",
    contactP: "如有任何問題或授權疑慮，歡迎隨時與我們聯繫：",
    contactEmail: "官方客戶支援信箱：support@hiddendata.app",

    warrantyTitle: "2.6 免責聲明 (「現況」提供 / \"AS-IS\")",
    warrantyP: "本軟體係依「現況」（AS-IS）及「現有」（AS-AVAILABLE）基礎提供，不附帶任何形式之明示或默示保證，包括但不限於適售性、特定用途適用性、所有權或不侵權之默示保證。我們不保證本軟體將不間斷、無錯誤運行，或完全免受裝置層級惡意程式、作業系統故障、瀏覽器更新或第三方雲端服務中斷（包括 Google Drive）之影響。您知悉並同意由您自行承擔使用本軟體及儲存加密檔案之全部風險，且您應全權負責為重要檔案與主密碼保留獨立備份。",

    liabilityTitle: "2.7 責任限制",
    liabilityP1: "在適用法律允許之最大範圍內，無論任何情況下，HiddenData、其開發者或關係企業均不對因您使用或無法使用本軟體所引起或相關之任何間接、附帶、特殊、衍生性或懲罰性損害負責，包括但不限於資料遺失、媒體檔案遺失、利潤損失或營業中斷（包含因遺忘主密碼或清除本機瀏覽器／應用程式資料所導致之永久性資料無法存取）。",
    liabilityP2: "無論任何情況下，我們就本條款或本軟體引起或相關之所有請求所負之累計賠償責任總額，絕不超過您為購買 Pro 終身授權實際支付之金額（$8.99 USD），若您使用免費版本則為零美元（$0.00）。",

    exportTitle: "2.8 出口管制與經濟制裁合規",
    exportP: "本軟體使用高強度密碼學演算法（AES-256-GCM），可能受美國及其他司法管轄區出口管制與經濟制裁法律之規範。您聲明並保證您並非位於受美國全面貿易禁運國家或地區、不受其控制、亦非該等國家或地區之國民或居民，且未名列任何美國政府限制對象清單。您同意不違反適用出口法律而出口、再出口或散布本軟體。",

    governingLawTitle: "2.9 準據法與爭議解決",
    governingLawP: "本服務條款以及因本軟體引起或與之相關的任何爭議或請求，均應受大韓民國法律管轄並依其解釋，且不適用任何法律衝突原則。凡無法透過本公司支援團隊（support@hiddendata.app）友好協商解決之爭議，均應提交大韓民國具管轄權法院專屬管轄。在適用法律允許之最大範圍內，您同意任何爭議解決程序僅以個人名義進行，不得作為集體訴訟、合併訴訟或代表訴訟。",

    translationNotice: "附註：若本文件之翻譯版本與英文版本之間存在任何差異或衝突，概以英文版本為準。",
    
    footerTerms: "服務條款與退款政策",
    footerPrivacy: "隱私權政策",
    footerChromeStore: "Chrome 線上應用程式商店",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. All rights reserved."
  },

  es: {
    pageTitle: "HiddenData - Política de Privacidad, Términos y Reembolso",
    headerBadge: "Bóveda cifrada para Android + Chrome",
    navHome: "← Volver al Inicio",
    navFeatures: "Funciones",
    navSecurity: "Seguridad",
    navCompare: "Comparativa",
    navUseCases: "Casos de Uso",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome Web Store",
    btnGooglePlay: "Disponible en Google Play",
    navPricing: "Precios",
    navGuide: "Guía Android",
    navFaq: "Preguntas",
    navPrivacy: "Privacidad",
    navReleaseNotes: "Notas de la versión",
    navTerms: "Términos y Reembolso",
    btnChromeStore: "Añadir a Chrome",
    mainTitle: "Política de Privacidad, Términos de Servicio y Reembolso",
    lastUpdated: "Última actualización: 7 de diciembre de 2026 | Fecha de vigencia: 7 de diciembre de 2026",
    
    secPrivacyTitle: "1. Política de Privacidad (Privacy Policy)",
    zkTitle: "1.1 Principios de Seguridad y Privacidad Absoluta (Zero-Knowledge)",
    zkP1: "HiddenData ('el Software') es una solución de bóveda de medios cifrada independiente de conocimiento cero (Zero-Knowledge) diseñada para brindar una sólida privacidad de datos del lado del cliente.",
    zkP2: "El Software utiliza cifrado autenticado AES-256-GCM y derivación de claves PBKDF2-HMAC-SHA256. Su contraseña maestra y el contenido en claro de sus archivos se procesan en su dispositivo y nunca se transmiten ni se almacenan en nuestros servidores (HiddenData no opera ningún servidor que los reciba). Mientras ve fotos, GIF y vídeos, estos se descifran en la memoria de su dispositivo; si guarda una copia descifrada, esa copia se escribe en su dispositivo. En Android, si abre un archivo en otra app o no es posible la reproducción en streaming dentro de la app, se escribe una copia descifrada temporal en el área de caché de la app, que se elimina cuando termina la reproducción, se bloquea la bóveda, cambia de app o se apaga la pantalla. Su clave de cifrado se guarda únicamente en forma envuelta (cifrada), como un KeySlot, en su dispositivo y, si inicia sesión con Google, en la carpeta oculta de aplicaciones de su propio Google Drive. Al tratarse de una arquitectura de conocimiento cero (Zero-Knowledge) del lado del cliente, no existen claves de puerta trasera, por lo que solo el titular de la contraseña maestra puede descifrar los datos.",
    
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

    analyticsTitle: "1.5 Analítica del Sitio Web, Cookies y Derechos de Privacidad de California (CCPA/CPRA)",
    analyticsP1: "Si bien la extensión de Chrome y la aplicación de Android de HiddenData funcionan bajo una estricta arquitectura de conocimiento cero sin almacenamiento remoto de datos de usuario, nuestro sitio web oficial (hiddendata.app) utiliza Google Analytics 4 (GA4) para recopilar métricas de tráfico anonimizadas (como vistas de página, tipo de navegador y región geográfica general) únicamente para mejorar el rendimiento del sitio y la experiencia de usuario. Estas analíticas dependen de cookies estándar o identificadores similares y nunca se vinculan con sus bóvedas cifradas ni con las credenciales de su cuenta de Google.",
    analyticsLi1: "Sin Venta ni Intercambio de Información Personal: En cumplimiento de la Ley de Privacidad del Consumidor de California (CCPA/CPRA) y otras leyes estatales aplicables de EE. UU., HiddenData no vende, alquila ni comparte su información personal con terceros para publicidad conductual entre contextos.",
    analyticsLi2: "Solicitudes de Privacidad: Puede ejercer sus derechos de acceso o solicitud de eliminación de cualquier correspondencia de soporte o registro de consultas escribiéndonos a support@hiddendata.app.",

    childrenTitle: "1.6 Privacidad de Menores (Cumplimiento COPPA)",
    childrenP: "HiddenData no está dirigido a menores de 13 años (ni menores de 16 años en el Espacio Económico Europeo) ni recopila deliberadamente información personal de ellos. Si es menor de 13 años, no utilice el Software ni nos envíe ningún dato personal.",

    secTermsTitle: "2. Términos de Servicio y Política de Reembolso",
    termsAcceptTitle: "2.1 Aceptación de los Términos",
    termsAcceptP: "Al descargar, instalar o utilizar HiddenData, usted acepta estos Términos de Servicio.",
    
    disclaimerTitle: "2.2 Advertencia de No Recuperabilidad de la Contraseña Maestra (Zero-Knowledge)",
    disclaimerWarning: "⚠️ ADVERTENCIA CRÍTICA: HiddenData implementa cifrado de conocimiento cero (Zero-Knowledge) del lado del cliente. Si olvida su contraseña maestra, NO existe ninguna puerta trasera ni mecanismo de recuperación. Ni el desarrollador ni terceros pueden recuperar sus datos. La custodia de su contraseña es de su exclusiva responsabilidad.",
    
    licenseTitle: "2.3 Licencia Pro de por Vida",
    licenseP1: "HiddenData Pro se adquiere mediante pago único con licencia de por vida (Lifetime License), sin tarifas de suscripción periódicas.",
    licenseP2: "Tras completar el pago único a través de Polar (extensión de Chrome en PC) o de Google Play (app de Android), el proveedor de pagos confirma la compra y Pro se activa, en PC y en Android, para la cuenta de Google con la que haya iniciado sesión. En una compra con Polar, el correo de compra debe coincidir con esa cuenta de Google; una compra con Google Play queda vinculada a su cuenta de Google al pagar. Debe iniciar sesión con Google antes de pagar. Pro se vuelve a comprobar cada 7 días; sin conexión, sigue activo hasta 30 días después de la última comprobación correcta, y al cerrar sesión se desactiva.",
    licenseVerifyP: "Información enviada a los proveedores de pago: al iniciar una compra en la extensión de Chrome, el correo de su cuenta de Google se añade a la dirección de la página de pago de Polar para rellenar previamente el correo de compra. Para confirmar una compra con Polar, la extensión de Chrome envía a Polar la clave de licencia y el ID de organización de Polar de HiddenData; al activar una clave, envía además una etiqueta de activación que contiene los primeros 12 caracteres de un hash unidireccional (SHA-256) del correo de su cuenta de Google. Las comprobaciones posteriores envían la clave de licencia, el ID de organización y el ID de activación. Del mismo modo, para confirmar una compra con Polar, la app de Android envía a Polar la clave de licencia y el ID de organización de Polar de HiddenData; al activar una clave, envía además una etiqueta de activación que contiene los primeros 12 caracteres de un hash unidireccional (SHA-256) del correo de su cuenta de Google, y las comprobaciones posteriores envían la clave de licencia, el ID de organización y el ID de activación. Tanto en la extensión de Chrome como en la app de Android, el correo del comprador que devuelve Polar solo se compara en su dispositivo con su cuenta de Google con sesión iniciada y no se almacena. La app de Android también entrega a Google Play un hash unidireccional del correo de su cuenta de Google como identificador de cuenta de la compra. Los archivos de prueba guardados en su Google Drive también contienen ese hash unidireccional. Estos datos solo se usan para confirmar su compra; HiddenData no opera ningún servidor que los reciba.",
    
    refundTitle: "2.4 Política de Reembolso (Polar y Google Play)",
    refundP1: "Cumplimos con las normativas de protección al consumidor de Polar (Merchant of Record).",
    refundP2: "Si dentro de los 14 días posteriores a la compra experimenta problemas técnicos que impidan el uso del software o no queda satisfecho, puede solicitar un reembolso completo.",
    refundLi1: "Cómo solicitarlo: Envíe un correo a support@hiddendata.app con su número de orden (Order ID) y el correo utilizado en la compra.",
    refundLi2: "Restricciones: La pérdida u olvido de su contraseña maestra no constituye un defecto del software y no califica para reembolso.",
    refundLi3: "Compras en Google Play: Las compras realizadas a través de Google Play Store en Android están sujetas a las políticas y procedimientos de reembolso estándar de Google Play. Para solicitar un reembolso en Android, siga el proceso oficial de reembolso dentro de Google Play o contáctenos con su número de pedido de Google Play (GPA.xxxx-...) para recibir asistencia.",
    
    contactTitle: "2.5 Soporte y Contacto",
    contactP: "Para asistencia técnica o consultas sobre su licencia, escríbanos a:",
    contactEmail: "Correo oficial de soporte: support@hiddendata.app",

    warrantyTitle: "2.6 Exclusión de Garantías (\"TAL CUAL\" / \"AS-IS\")",
    warrantyP: "EL SOFTWARE SE PROPORCIONA \"TAL CUAL\" (\"AS-IS\") Y \"SEGÚN DISPONIBILIDAD\" (\"AS-AVAILABLE\"), SIN GARANTÍAS DE NINGÚN TIPO, YA SEAN EXPRESAS O IMPLÍCITAS, INCLUIDAS, SIN LIMITACIÓN, LAS GARANTÍAS IMPLÍCITAS DE COMERCIABILIDAD, IDONEIDAD PARA UN PROPÓSITO PARTICULAR, TITULARIDAD O NO INFRACCIÓN. NO GARANTIZAMOS QUE EL SOFTWARE FUNCIONE SIN INTERRUPCIONES, SIN ERRORES O QUE SEA COMPLETAMENTE INMUNE A MALWARE A NIVEL DE DISPOSITIVO, FALLOS DEL SISTEMA OPERATIVO, ACTUALIZACIONES DEL NAVEGADOR O INTERRUPCIONES DE SERVICIOS EN LA NUBE DE TERCEROS (INCLUIDO GOOGLE DRIVE). USTED RECONOCE QUE UTILIZA EL SOFTWARE Y ALMACENA ARCHIVOS CIFRADOS BAJO SU PROPIO Y EXCLUSIVO RIESGO, Y QUE ES EL ÚNICO RESPONSABLE DE MANTENER COPIAS DE SEGURIDAD INDEPENDIENTES DE SUS ARCHIVOS CRÍTICOS Y DE SU CONTRASEÑA MAESTRA.",

    liabilityTitle: "2.7 Limitación de Responsabilidad",
    liabilityP1: "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY APLICABLE, EN NINGÚN CASO HIDDENDATA, SUS DESARROLLADORES O AFILIADOS SERÁN RESPONSABLES POR DAÑOS INDIRECTOS, INCIDENTALES, ESPECIALES, CONSECUENTES O PUNITIVOS, INCLUIDOS, SIN LIMITACIÓN, PÉRDIDA DE DATOS, PÉRDIDA DE ARCHIVOS MULTIMEDIA, LUCRO CESANTE O INTERRUPCIÓN DEL NEGOCIO DERIVADOS DE O RELACIONADOS CON EL USO O LA IMPOSIBILIDAD DE USAR EL SOFTWARE (INCLUIDA LA INACCESIBILIDAD PERMANENTE DE LOS DATOS CAUSADA POR EL OLVIDO DE LA CONTRASEÑA MAESTRA O EL BORRADO DE LOS DATOS LOCALES DEL NAVEGADOR O DE LA APLICACIÓN).",
    liabilityP2: "EN NINGÚN CASO NUESTRA RESPONSABILIDAD TOTAL AGREGADA POR TODAS LAS RECLAMACIONES DERIVADAS DE O RELACIONADAS CON ESTOS TÉRMINOS O EL SOFTWARE EXCEDERÁ EL IMPORTE QUE USTED HAYA PAGADO EFECTIVAMENTE POR LA LICENCIA PRO DE POR VIDA ($8.99 USD), O CERO DÓLARES ($0.00) SI UTILIZA LA VERSIÓN GRATUITA.",

    exportTitle: "2.8 Control de Exportaciones y Cumplimiento de Sanciones",
    exportP: "El Software utiliza algoritmos criptográficos sólidos (AES-256-GCM) y puede estar sujeto a leyes de control de exportaciones y sanciones económicas de los Estados Unidos y otras jurisdicciones. Usted declara y garantiza que no se encuentra en, no está bajo el control de, ni es nacional o residente de ningún país o región sujeto a embargos comerciales integrales de EE. UU., ni figura en ninguna lista de partes restringidas del gobierno de EE. UU. Acepta no exportar, reexportar ni distribuir el Software infringiendo las leyes de exportación aplicables.",

    governingLawTitle: "2.9 Ley Aplicable y Resolución de Disputas",
    governingLawP: "Estos Términos de Servicio y cualquier disputa o reclamación que surja de o esté relacionada con el Software se regirán e interpretarán de acuerdo con las leyes de la República de Corea, sin tener en cuenta sus principios sobre conflicto de leyes. Toda disputa que no pueda resolverse amigablemente a través de nuestro equipo de soporte (support@hiddendata.app) se someterá a la jurisdicción exclusiva de los tribunales competentes de la República de Corea. En la máxima medida permitida por la ley aplicable, usted acepta que cualquier procedimiento de resolución de disputas se llevará a cabo únicamente de forma individual y no mediante una acción colectiva, consolidada o representativa.",

    translationNotice: "Nota: En caso de cualquier discrepancia o conflicto entre las versiones traducidas y la versión en inglés de este documento, prevalecerá la versión en inglés.",
    
    footerTerms: "Términos y Política de Reembolso",
    footerPrivacy: "Política de Privacidad",
    footerChromeStore: "Chrome Web Store",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. Todos los derechos reservados."
  },

  de: {
    pageTitle: "HiddenData - Datenschutzerklärung, AGB & Rückerstattungsrichtlinie",
    headerBadge: "Verschlüsselter Tresor für Android + Chrome",
    navHome: "← Zurück zur Startseite",
    navFeatures: "Funktionen",
    navSecurity: "Sicherheit",
    navCompare: "Vergleich",
    navUseCases: "Anwendungsfälle",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome Web Store",
    btnGooglePlay: "Bei Google Play laden",
    navPricing: "Preise",
    navGuide: "Android-Anleitung",
    navFaq: "FAQ",
    navPrivacy: "Datenschutz",
    navReleaseNotes: "Versionshinweise",
    navTerms: "AGB & Rückerstattung",
    btnChromeStore: "Zu Chrome hinzufügen",
    mainTitle: "Datenschutzerklärung, Nutzungsbedingungen & Rückerstattung",
    lastUpdated: "Zuletzt aktualisiert: 7. Dezember 2026 | Gültig ab: 7. Dezember 2026",
    
    secPrivacyTitle: "1. Datenschutzerklärung (Privacy Policy)",
    zkTitle: "1.1 Zero-Knowledge-Sicherheitsprinzip",
    zkP1: "HiddenData ('die Software') ist ein unabhängiges Zero-Knowledge-Medientresor-Studio, das für starken clientseitigen Datenschutz entwickelt wurde.",
    zkP2: "Die Software nutzt authentifizierte AES-256-GCM-Verschlüsselung und die Schlüsselableitung PBKDF2-HMAC-SHA256. Ihr Master-Passwort und der Klartext Ihrer Dateien werden auf Ihrem Gerät verarbeitet und weder an unsere Server übertragen noch dort gespeichert (HiddenData betreibt keinen Server, der sie empfängt). Beim Ansehen von Fotos, GIFs und Videos werden diese im Arbeitsspeicher Ihres Geräts entschlüsselt; wenn Sie eine entschlüsselte Kopie speichern, wird diese Kopie auf Ihr Gerät geschrieben. Wenn Sie unter Android eine Datei in einer anderen App öffnen oder die Streaming-Wiedergabe in der App nicht möglich ist, wird eine temporäre entschlüsselte Kopie im Cache-Bereich der App abgelegt und gelöscht, sobald die Wiedergabe endet, der Tresor gesperrt wird, Sie die App wechseln oder der Bildschirm ausgeht. Ihr Verschlüsselungsschlüssel wird nur in umhüllter (verschlüsselter) Form als KeySlot gespeichert – auf Ihrem Gerät und, wenn Sie sich mit Google anmelden, im versteckten App-Ordner Ihres eigenen Google Drive. Als clientseitige Zero-Knowledge-Architektur existieren keine Hintertür-Schlüssel, sodass nur der Inhaber des Master-Passworts die Daten entschlüsseln kann.",
    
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

    analyticsTitle: "1.5 Website-Analyse, Cookies & Kalifornische Datenschutzrechte (CCPA/CPRA)",
    analyticsP1: "Während die HiddenData Chrome-Erweiterung und die Android-App nach einer strengen Zero-Knowledge-Architektur ohne entfernte Speicherung von Nutzerdaten arbeiten, verwendet unsere offizielle Website (hiddendata.app) Google Analytics 4 (GA4), um anonymisierte Traffic-Kennzahlen (wie Seitenaufrufe, Browsertyp und allgemeine geografische Region) ausschließlich zur Verbesserung der Website-Leistung und Nutzererfahrung zu erfassen. Diese Analyse stützt sich auf Standard-Cookies oder ähnliche Kennungen und wird niemals mit Ihren verschlüsselten Tresoren oder Google-Konto-Zugangsdaten verknüpft.",
    analyticsLi1: "Kein Verkauf und keine Weitergabe personenbezogener Daten: Gemäß dem California Consumer Privacy Act (CCPA/CPRA) und anderen anwendbaren US-Bundesstaatengesetzen verkauft, vermietet oder teilt HiddenData Ihre personenbezogenen Daten nicht an bzw. mit Dritten für kontextübergreifende verhaltensbezogene Werbung.",
    analyticsLi2: "Datenschutzanfragen: Sie können Ihre Rechte auf Auskunft oder Löschung von Support-Korrespondenz oder Anfrageunterlagen ausüben, indem Sie uns unter support@hiddendata.app kontaktieren.",

    childrenTitle: "1.6 Schutz von Kindern (COPPA-Konformität)",
    childrenP: "HiddenData richtet sich nicht an Kinder unter 13 Jahren (bzw. unter 16 Jahren im Europäischen Wirtschaftsraum) und erhebt wissentlich keine personenbezogenen Daten von ihnen. Wenn Sie unter 13 Jahre alt sind, nutzen Sie die Software bitte nicht und übermitteln Sie uns keine personenbezogenen Daten.",

    secTermsTitle: "2. Nutzungsbedingungen & Rückerstattungsrichtlinie",
    termsAcceptTitle: "2.1 Zustimmung zu den Bedingungen",
    termsAcceptP: "Mit dem Herunterladen oder der Nutzung von HiddenData erklären Sie sich mit diesen Bedingungen einverstanden.",
    
    disclaimerTitle: "2.2 Warnung vor Unwiederbringlichkeit des Master-Passworts",
    disclaimerWarning: "⚠️ WICHTIGER HINWEIS: HiddenData basiert auf kompromissloser Zero-Knowledge-Verschlüsselung. Bei Verlust des Master-Passworts gibt es technisch KEINE Hintertür und KEINE Möglichkeit zur Wiederherstellung. Die Verantwortung für die Verwahrung des Passworts liegt allein beim Nutzer.",
    
    licenseTitle: "2.3 Pro Lebenslange Lizenz",
    licenseP1: "HiddenData Pro wird als Einmalkauf (Lifetime License) ohne wiederkehrende Abogebühren angeboten.",
    licenseP2: "Nach Abschluss der Einmalzahlung über Polar (Chrome-Erweiterung am PC) oder Google Play (Android-App) bestätigt der Zahlungsanbieter den Kauf, und Pro wird für das angemeldete Google-Konto auf PC und Android freigeschaltet. Bei einem Polar-Kauf muss die Kauf-E-Mail mit dem angemeldeten Google-Konto übereinstimmen; ein Google-Play-Kauf wird beim Bezahlen an Ihr Google-Konto gebunden. Vor der Zahlung ist eine Google-Anmeldung erforderlich. Pro wird alle 7 Tage neu geprüft; offline bleibt es bis zu 30 Tage nach der letzten erfolgreichen Prüfung aktiv, und bei Abmeldung wird es deaktiviert.",
    licenseVerifyP: "An Zahlungsanbieter übermittelte Daten: Wenn Sie in der Chrome-Erweiterung einen Kauf beginnen, wird die E-Mail-Adresse Ihres Google-Kontos an die Adresse der Polar-Bezahlseite angehängt, um die Kauf-E-Mail vorab auszufüllen. Zur Bestätigung eines Polar-Kaufs sendet die Chrome-Erweiterung den Lizenzschlüssel und die Polar-Organisations-ID von HiddenData an Polar; bei der Aktivierung eines Schlüssels sendet sie zusätzlich ein Aktivierungslabel mit den ersten 12 Zeichen eines Einweg-Hashes (SHA-256) Ihrer Google-Konto-E-Mail. Spätere Prüfungen senden Lizenzschlüssel, Organisations-ID und Aktivierungs-ID. Ebenso sendet die Android-App zur Bestätigung eines Polar-Kaufs den Lizenzschlüssel und die Polar-Organisations-ID von HiddenData an Polar; bei der Aktivierung eines Schlüssels sendet sie zusätzlich ein Aktivierungslabel mit den ersten 12 Zeichen eines Einweg-Hashes (SHA-256) Ihrer Google-Konto-E-Mail, und spätere Prüfungen senden Lizenzschlüssel, Organisations-ID und Aktivierungs-ID. Sowohl in der Chrome-Erweiterung als auch in der Android-App wird die von Polar zurückgegebene E-Mail des Käufers nur auf Ihrem Gerät mit dem angemeldeten Google-Konto verglichen und nicht gespeichert. Zudem übergibt die Android-App Google Play einen Einweg-Hash Ihrer Google-Konto-E-Mail als Kontokennung des Kaufs. Auch die in Ihrem Google Drive gespeicherten Nachweisdateien enthalten diesen Einweg-Hash. Diese Daten dienen ausschließlich der Kaufbestätigung; HiddenData betreibt keinen Server, der sie empfängt.",
    
    refundTitle: "2.4 Rückerstattungsrichtlinie (Polar & Google Play)",
    refundP1: "Wir halten uns vollständig an die Verbraucherschutzstandards von Polar (Merchant of Record).",
    refundP2: "Sollte die Software innerhalb von 14 Tagen nach dem Kauf technische Mängel aufweisen oder Sie nicht zufrieden sein, erstatten wir Ihnen den vollen Betrag zurück.",
    refundLi1: "Antragstellung: Senden Sie Ihre Bestellnummer und E-Mail-Adresse an support@hiddendata.app.",
    refundLi2: "Einschränkungen: Ein Verlust des Master-Passworts stellt keinen Softwaremangel dar und berechtigt nicht zur Rückerstattung.",
    refundLi3: "Käufe über Google Play: Käufe, die auf Android über den Google Play Store getätigt wurden, unterliegen den Standard-Rückerstattungsrichtlinien und -verfahren von Google Play. Für Rückerstattungsanfragen auf Android folgen Sie bitte dem offiziellen Rückerstattungsprozess in Google Play oder kontaktieren Sie uns unter Angabe Ihrer Google Play-Bestellnummer (GPA.xxxx-...).",
    
    contactTitle: "2.5 Entwickler-Support & Kontakt",
    contactP: "Bei Fragen oder technischen Problemen wenden Sie sich bitte an:",
    contactEmail: "Offizielle Support-E-Mail: support@hiddendata.app",

    warrantyTitle: "2.6 Gewährleistungsausschluss (\"WIE BESEHEN\" / \"AS-IS\")",
    warrantyP: "DIE SOFTWARE WIRD \"WIE BESEHEN\" (\"AS-IS\") UND \"WIE VERFÜGBAR\" (\"AS-AVAILABLE\") BEREITGESTELLT, OHNE JEGLICHE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF STILLSCHWEIGENDE GEWÄHRLEISTUNGEN DER MARKTGÄNGIGKEIT, EIGNUNG FÜR EINEN BESTIMMTEN ZWECK, DES EIGENTUMSRECHTS ODER DER NICHTVERLETZUNG VON RECHTEN DRITTER. WIR GEWÄHRLEISTEN NICHT, DASS DIE SOFTWARE UNUNTERBROCHEN ODER FEHLERFREI FUNKTIONIERT ODER VOLLSTÄNDIG IMMUN GEGEN GERÄTESEITIGE MALWARE, BETRIEBSSYSTEMAUSFÄLLE, BROWSER-UPDATES ODER AUSFÄLLE VON CLOUD-DIENSTEN DRITTER (EINSCHLIESSLICH GOOGLE DRIVE) IST. SIE ERKENNEN AN, DASS SIE DIE SOFTWARE AUF EIGENES ALLEINIGES RISIKO NUTZEN UND VERSCHLÜSSELTE DATEIEN AUF EIGENES RISIKO SPEICHERN UND ALLEIN FÜR UNABHÄNGIGE SICHERUNGSKOPIEN IHRER WICHTIGEN DATEIEN UND IHRES MASTER-PASSWORTS VERANTWORTLICH SIND.",

    liabilityTitle: "2.7 Haftungsbeschränkung",
    liabilityP1: "SOWEIT NACH GELTENDEM RECHT MAXIMAL ZULÄSSIG, HAFTEN HIDDENDATA, SEINE ENTWICKLER ODER VERBUNDENE UNTERNEHMEN IN KEINEM FALL FÜR INDIREKTE, ZUFÄLLIGE, BESONDERE, FOLGE- ODER STRAFSCHÄDEN, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF DATENVERLUST, VERLUST VON MEDIENDATEIEN, ENTGANGENEN GEWINN ODER GESCHÄFTSUNTERBRECHUNGEN, DIE SICH AUS ODER IM ZUSAMMENHANG MIT DER NUTZUNG ODER NICHTNUTZBARKEIT DER SOFTWARE ERGEBEN (EINSCHLIESSLICH DAUERHAFTER UNZUGÄNGLICHKEIT VON DATEN DURCH EIN VERGESSENES MASTER-PASSWORT ODER GELÖSCHTE LOKALE BROWSER-/APP-DATEN).",
    liabilityP2: "IN KEINEM FALL ÜBERSTEIGT UNSERE GESAMTHAFTUNG FÜR ALLE ANSPRÜCHE AUS ODER IM ZUSAMMENHANG MIT DIESEN BEDINGUNGEN ODER DER SOFTWARE DEN BETRAG, DEN SIE TATSÄCHLICH FÜR DIE PRO LIFETIME-LIZENZ BEZAHLT HABEN ($8.99 USD), BZW. NULL DOLLAR ($0.00), WENN SIE DIE KOSTENLOSE VERSION NUTZEN.",

    exportTitle: "2.8 Exportkontrolle & Einhaltung von Sanktionen",
    exportP: "Die Software verwendet starke kryptografische Algorithmen (AES-256-GCM) und kann Exportkontroll- und Wirtschaftssanktionsgesetzen der Vereinigten Staaten und anderer Rechtsordnungen unterliegen. Sie sichern zu und gewährleisten, dass Sie sich nicht in einem Land oder einer Region befinden, unter deren Kontrolle stehen oder Staatsangehörige(r) bzw. Einwohner(in) eines Landes oder einer Region sind, die umfassenden US-Handelsembargos unterliegt, noch auf einer Sanktions- oder Verbotsliste der US-Regierung geführt werden. Sie stimmen zu, die Software nicht unter Verstoß gegen geltende Exportgesetze zu exportieren, zu reexportieren oder zu verbreiten.",

    governingLawTitle: "2.9 Anwendbares Recht & Streitbeilegung",
    governingLawP: "Diese Nutzungsbedingungen sowie sämtliche Streitigkeiten oder Ansprüche aus oder im Zusammenhang mit der Software unterliegen dem Recht der Republik Korea unter Ausschluss des Kollisionsrechts. Jede Streitigkeit, die nicht gütlich über unser Support-Team (support@hiddendata.app) beigelegt werden kann, unterliegt der ausschließlichen Zuständigkeit der zuständigen Gerichte der Republik Korea. Soweit gesetzlich zulässig, stimmen Sie zu, dass sämtliche Streitbeilegungsverfahren ausschließlich individuell und nicht als Sammel-, Verbands- oder Repräsentativklage durchgeführt werden.",

    translationNotice: "Hinweis: Im Falle von Abweichungen oder Widersprüchen zwischen übersetzten Versionen und der englischen Version dieses Dokuments hat die englische Version Vorrang.",
    
    footerTerms: "AGB & Rückerstattung",
    footerPrivacy: "Datenschutzerklärung",
    footerChromeStore: "Chrome Web Store",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. Alle Rechte vorbehalten."
  },

  fr: {
    pageTitle: "HiddenData - Politique de Confidentialité, Conditions & Remboursement",
    headerBadge: "Coffre-fort chiffré Android + Chrome",
    navHome: "← Retour à l'Accueil",
    navFeatures: "Fonctionnalités",
    navSecurity: "Sécurité",
    navCompare: "Comparatif",
    navUseCases: "Cas d'usage",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome Web Store",
    btnGooglePlay: "Télécharger sur Google Play",
    navPricing: "Tarifs",
    navGuide: "Guide Android",
    navFaq: "FAQ",
    navPrivacy: "Confidentialité",
    navReleaseNotes: "Notes de version",
    navTerms: "Conditions & Remboursement",
    btnChromeStore: "Ajouter à Chrome",
    mainTitle: "Politique de Confidentialité, Conditions d'Utilisation & Remboursement",
    lastUpdated: "Dernière mise à jour : 7 décembre 2026 | Date d'effet : 7 décembre 2026",
    
    secPrivacyTitle: "1. Politique de Confidentialité (Privacy Policy)",
    zkTitle: "1.1 Architecture de Sécurité et Confidentialité Absolue (Zero-Knowledge)",
    zkP1: "HiddenData ('le Logiciel') est une solution de coffre-fort multimédia chiffrée et indépendante à architecture Zero-Knowledge conçue pour offrir une solide confidentialité des données côté client.",
    zkP2: "Le Logiciel utilise le chiffrement authentifié AES-256-GCM et la dérivation de clé PBKDF2-HMAC-SHA256. Votre mot de passe maître et le contenu en clair de vos fichiers sont traités sur votre appareil et ne sont jamais transmis à nos serveurs ni conservés par eux (HiddenData n'exploite aucun serveur qui les reçoive). Pendant la consultation de photos, GIF et vidéos, ils sont déchiffrés dans la mémoire de votre appareil ; si vous enregistrez une copie déchiffrée, cette copie est écrite sur votre appareil. Sous Android, si vous ouvrez un fichier dans une autre application ou si la lecture en streaming dans l'application est impossible, une copie déchiffrée temporaire est écrite dans la zone de cache de l'application, puis supprimée à la fin de la lecture, au verrouillage du coffre, au changement d'application ou à l'extinction de l'écran. Votre clé de chiffrement n'est stockée que sous forme enveloppée (chiffrée), sous la forme d'un KeySlot, sur votre appareil et, si vous vous connectez avec Google, dans le dossier d'application masqué de votre propre Google Drive. En tant qu'architecture Zero-Knowledge côté client, aucune clé de porte dérobée n'existe : seul le titulaire du mot de passe maître peut déchiffrer les données.",
    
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

    analyticsTitle: "1.5 Analyse du Site Web, Cookies et Droits à la Vie Privée en Californie (CCPA/CPRA)",
    analyticsP1: "Bien que l'extension Chrome et l'application Android HiddenData fonctionnent selon une architecture Zero-Knowledge stricte sans stockage distant de données utilisateur, notre site officiel (hiddendata.app) utilise Google Analytics 4 (GA4) pour collecter des métriques de trafic anonymisées (telles que les pages vues, le type de navigateur et la région géographique générale) uniquement afin d'améliorer les performances du site et l'expérience utilisateur. Ces analyses reposent sur des cookies standard ou identifiants similaires et ne sont jamais liées à vos coffres chiffrés ni aux identifiants de votre compte Google.",
    analyticsLi1: "Aucune vente ni partage d'informations personnelles : Conformément au California Consumer Privacy Act (CCPA/CPRA) et aux autres lois applicables des États américains sur la confidentialité, HiddenData ne vend, ne loue ni ne partage vos informations personnelles avec des tiers à des fins de publicité comportementale inter-contextes.",
    analyticsLi2: "Demandes relatives à la vie privée : Vous pouvez exercer vos droits d'accès ou de demande de suppression de toute correspondance ou historique de demande d'assistance en nous contactant à support@hiddendata.app.",

    childrenTitle: "1.6 Confidentialité des Enfants (Conformité COPPA)",
    childrenP: "HiddenData ne s'adresse pas aux enfants de moins de 13 ans (ou de moins de 16 ans dans l'Espace économique européen) et ne collecte pas sciemment de renseignements personnels les concernant. Si vous avez moins de 13 ans, veuillez ne pas utiliser le Logiciel ni nous transmettre de données personnelles.",

    secTermsTitle: "2. Conditions d'Utilisation & Politique de Remboursement",
    termsAcceptTitle: "2.1 Acceptation des Conditions",
    termsAcceptP: "En téléchargeant ou en utilisant HiddenData, vous acceptez les présentes conditions.",
    
    disclaimerTitle: "2.2 Avertissement de Non-Récupération du Mot de Passe Maître",
    disclaimerWarning: "⚠️ AVERTISSEMENT CRUCIAL : HiddenData applique un chiffrement Zero-Knowledge absolu. En cas de perte de votre mot de passe maître, il n'existe techniquement AUCUNE porte dérobée ni possibilité de récupération. Vous êtes seul responsable de la conservation de votre mot de passe.",
    
    licenseTitle: "2.3 Licence Pro à Vie",
    licenseP1: "HiddenData Pro est proposé en achat unique avec licence à vie (Lifetime License), sans abonnement récurrent.",
    licenseP2: "Après le paiement unique via Polar (extension Chrome sur PC) ou Google Play (application Android), le prestataire de paiement confirme l'achat et Pro est activé, sur PC comme sur Android, pour le compte Google connecté. Pour un achat Polar, l'e-mail d'achat doit correspondre à ce compte Google ; un achat Google Play est lié à votre compte Google au moment du paiement. Une connexion Google est requise avant le paiement. Pro est revérifié tous les 7 jours ; hors connexion, il reste actif jusqu'à 30 jours après la dernière vérification réussie, et il est désactivé à la déconnexion.",
    licenseVerifyP: "Informations transmises aux prestataires de paiement : lorsque vous démarrez un achat dans l'extension Chrome, l'e-mail de votre compte Google est ajouté à l'adresse de la page de paiement Polar afin de préremplir l'e-mail d'achat. Pour confirmer un achat Polar, l'extension Chrome envoie à Polar la clé de licence et l'identifiant d'organisation Polar de HiddenData ; lors de l'activation d'une clé, elle envoie aussi une étiquette d'activation contenant les 12 premiers caractères d'un hachage à sens unique (SHA-256) de l'e-mail de votre compte Google. Les vérifications suivantes envoient la clé de licence, l'identifiant d'organisation et l'identifiant d'activation. De même, pour confirmer un achat Polar, l'application Android envoie à Polar la clé de licence et l'identifiant d'organisation Polar de HiddenData ; lors de l'activation d'une clé, elle envoie aussi une étiquette d'activation contenant les 12 premiers caractères d'un hachage à sens unique (SHA-256) de l'e-mail de votre compte Google, et les vérifications suivantes envoient la clé de licence, l'identifiant d'organisation et l'identifiant d'activation. Dans l'extension Chrome comme dans l'application Android, l'e-mail de l'acheteur renvoyé par Polar est uniquement comparé, sur votre appareil, au compte Google connecté et n'est pas conservé. L'application Android transmet également à Google Play un hachage à sens unique de l'e-mail de votre compte Google comme identifiant de compte de l'achat. Les fichiers de preuve conservés dans votre Google Drive contiennent également ce hachage à sens unique. Ces informations servent uniquement à confirmer votre achat ; HiddenData n'exploite aucun serveur qui les reçoive.",
    
    refundTitle: "2.4 Politique de Remboursement (Polar & Google Play)",
    refundP1: "Nous respectons pleinement les normes de protection des consommateurs de Polar (Merchant of Record).",
    refundP2: "Si un problème technique empêche l'utilisation du logiciel dans les 14 jours suivant l'achat, vous pouvez demander un remboursement intégral.",
    refundLi1: "Procédure : Envoyez votre numéro de commande et adresse e-mail à support@hiddendata.app.",
    refundLi2: "Restrictions : L'oubli du mot de passe maître ne constitue pas un défaut du logiciel et n'ouvre pas droit au remboursement.",
    refundLi3: "Achats sur Google Play : Les achats effectués via le Google Play Store sur Android sont soumis aux politiques et procédures de remboursement standard de Google Play. Pour toute demande de remboursement sur Android, veuillez suivre la procédure officielle dans Google Play ou nous contacter avec votre numéro de commande Google Play (GPA.xxxx-...) pour obtenir de l'aide.",
    
    contactTitle: "2.5 Contact & Support",
    contactP: "Pour toute question technique ou relative à votre licence, contactez-nous :",
    contactEmail: "E-mail de support officiel : support@hiddendata.app",

    warrantyTitle: "2.6 Exclusion de Garanties (\"EN L'ÉTAT\" / \"AS-IS\")",
    warrantyP: "LE LOGICIEL EST FOURNI \"EN L'ÉTAT\" (\"AS-IS\") ET \"SELON DISPONIBILITÉ\" (\"AS-AVAILABLE\"), SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU IMPLICITE, Y COMPRIS, SANS S'Y LIMITER, LES GARANTIES IMPLICITES DE QUALITÉ MARCHANDE, D'ADÉQUATION À UN USAGE PARTICULIER, DE TITRE OU DE NON-CONTREFAÇON. NOUS NE GARANTISSONS PAS QUE LE LOGICIEL FONCTIONNERA SANS INTERRUPTION OU SANS ERREUR, NI QU'IL SERA TOTALEMENT EXEMPT DE LOGICIELS MALVEILLANTS AU NIVEAU DE L'APPAREIL, DE PANNES DU SYSTÈME D'EXPLOITATION, DE MISES À JOUR DU NAVIGATEUR OU D'INTERRUPTIONS DE SERVICES CLOUD TIERS (Y COMPRIS GOOGLE DRIVE). VOUS RECONNAISSEZ UTILISER LE LOGICIEL ET STOCKER DES FICHIERS CHIFFRÉS À VOS PROPRES RISQUES ET PÉRILS, ET VOUS ÊTES SEUL RESPONSABLE DE LA CONSERVATION DE SAUVEGARDES INDÉPENDANTES DE VOS FICHIERS CRITIQUES ET DE VOTRE MOT DE PASSE MAÎTRE.",

    liabilityTitle: "2.7 Limitation de Responsabilité",
    liabilityP1: "DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI APPLICABLE, EN AUCUN CAS HIDDENDATA, SES DÉVELOPPEURS OU SES AFFILIÉS NE SERONT RESPONSABLES DES DOMMAGES INDIRECTS, ACCESSOIRES, SPÉCIAUX, CONSÉCUTIFS OU PUNITIFS, Y COMPRIS, SANS LIMITATION, LA PERTE DE DONNÉES, LA PERTE DE FICHIERS MULTIMÉDIAS, LA PERTE DE PROFITS OU L'INTERRUPTION D'ACTIVITÉ RÉSULTANT DE OU LIÉS À L'UTILISATION OU À L'INCAPACITÉ D'UTILISER LE LOGICIEL (Y COMPRIS L'INACCESSIBILITÉ PERMANENTE DES DONNÉES CAUSÉE PAR L'OUBLI DU MOT DE PASSE MAÎTRE OU L'EFFACEMENT DES DONNÉES LOCALES DU NAVIGATEUR OU DE L'APPLICATION).",
    liabilityP2: "EN AUCUN CAS NOTRE RESPONSABILITÉ GLOBALE TOTALE POUR TOUTES RÉCLAMATIONS DÉCOULANT DE OU LIÉES AUX PRÉSENTES CONDITIONS OU AU LOGICIEL N'EXCÉDERA LE MONTANT QUE VOUS AVEZ EFFECTIVEMENT PAYÉ POUR LA LICENCE PRO À VIE ($8.99 USD), OU ZÉRO DOLLAR ($0.00) SI VOUS UTILISEZ LA VERSION GRATUITE.",

    exportTitle: "2.8 Contrôle des Exportations & Conformité aux Sanctions",
    exportP: "Le Logiciel utilise des algorithmes cryptographiques robustes (AES-256-GCM) et peut être soumis aux lois sur le contrôle des exportations et aux sanctions économiques des États-Unis et d'autres juridictions. Vous déclarez et garantissez que vous ne vous trouvez pas dans un pays ou une région soumis à des embargos commerciaux complets des États-Unis, n'êtes pas sous son contrôle, n'en êtes ni ressortissant ni résident, et ne figurez sur aucune liste de parties restreintes du gouvernement américain. Vous vous engagez à ne pas exporter, réexporter ou distribuer le Logiciel en violation des lois d'exportation applicables.",

    governingLawTitle: "2.9 Droit Applicable & Règlement des Litiges",
    governingLawP: "Les présentes Conditions d'Utilisation et tout litige ou réclamation découlant du Logiciel ou s'y rapportant sont régis et interprétés conformément aux lois de la République de Corée, sans égard aux principes de conflit de lois. Tout litige qui ne pourrait être réglé à l'amiable via notre équipe d'assistance (support@hiddendata.app) sera soumis à la compétence exclusive des tribunaux compétents de la République de Corée. Dans toute la mesure permise par la loi applicable, vous acceptez que toute procédure de règlement des litiges soit menée uniquement à titre individuel et non dans le cadre d'une action collective, consolidée ou représentative.",

    translationNotice: "Remarque : En cas de divergence ou de conflit entre les versions traduites et la version anglaise du présent document, la version anglaise prévaudra.",
    
    footerTerms: "Conditions & Remboursement",
    footerPrivacy: "Politique de Confidentialité",
    footerChromeStore: "Chrome Web Store",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. Tous droits réservés."
  },

  pt_BR: {
    pageTitle: "HiddenData - Política de Privacidade, Termos & Reembolso",
    headerBadge: "Cofre criptografado Android + Chrome",
    navHome: "← Voltar ao Início",
    navFeatures: "Recursos",
    navSecurity: "Segurança",
    navCompare: "Comparação",
    navUseCases: "Casos de Uso",
    navGooglePlay: "Google Play",
    navChromeStore: "Chrome Web Store",
    btnGooglePlay: "Baixar no Google Play",
    navPricing: "Planos",
    navGuide: "Guia Android",
    navFaq: "Dúvidas",
    navPrivacy: "Privacidade",
    navReleaseNotes: "Notas de lançamento",
    navTerms: "Termos & Reembolso",
    btnChromeStore: "Adicionar ao Chrome",
    mainTitle: "Política de Privacidade, Termos de Serviço & Reembolso",
    lastUpdated: "Última atualização: 7 de dezembro de 2026 | Data de vigência: 7 de dezembro de 2026",
    
    secPrivacyTitle: "1. Política de Privacidade (Privacy Policy)",
    zkTitle: "1.1 Princípios de Segurança e Total Privacidade (Zero-Knowledge)",
    zkP1: "O HiddenData ('o Software') é uma solução independente de cofre de mídia criptografado com arquitetura Zero-Knowledge projetada para oferecer forte privacidade de dados no lado do cliente.",
    zkP2: "O Software emprega criptografia autenticada AES-256-GCM e derivação de chave PBKDF2-HMAC-SHA256. Sua senha mestra e o conteúdo em texto claro dos seus arquivos são processados no seu dispositivo e nunca são enviados nem armazenados em nossos servidores (o HiddenData não opera nenhum servidor que os receba). Enquanto você vê fotos, GIFs e vídeos, eles são descriptografados na memória do seu dispositivo; se você salvar uma cópia descriptografada, essa cópia é gravada no seu dispositivo. No Android, se você abrir um arquivo em outro app ou a reprodução por streaming no app não for possível, uma cópia descriptografada temporária é gravada na área de cache do app e é apagada quando a reprodução termina, o cofre é bloqueado, você troca de app ou a tela desliga. Sua chave de criptografia é armazenada apenas de forma envolvida (criptografada), como um KeySlot, no seu dispositivo e, se você entrar com o Google, na pasta oculta de aplicativos do seu próprio Google Drive. Como uma arquitetura de conhecimento zero (Zero-Knowledge) do lado do cliente, não existem chaves de backdoor, de modo que apenas o detentor da senha mestra pode descriptografar os dados.",
    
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
    dataRetentionP: "Como não guardamos dados de usuários em servidores remotos, a exclusão dos dados fica sob o seu controle. Ao apagar sua pasta local ou a pasta HiddenData_Vault no Google Drive, seus dados são permanentemente destruídos. No entanto, o arquivo de configuração mestra e os arquivos de prova da licença Pro guardados no espaço oculto exclusivo do app (appDataFolder) do seu Google Drive não são removidos ao apagar a pasta HiddenData_Vault; para removê-los, exclua os dados ocultos do HiddenData ou desconecte o app nas configurações do Google Drive (Gerenciar apps).",

    analyticsTitle: "1.5 Análise do Site, Cookies e Direitos de Privacidade da Califórnia (CCPA/CPRA)",
    analyticsP1: "Embora a extensão Chrome e o aplicativo Android do HiddenData operem sob uma arquitetura estrita de conhecimento zero sem armazenamento remoto de dados do usuário, nosso site oficial (hiddendata.app) utiliza o Google Analytics 4 (GA4) para coletar métricas de tráfego anonimizadas (como visualizações de página, tipo de navegador e região geográfica geral) exclusivamente para melhorar o desempenho do site e a experiência do usuário. Essas análises dependem de cookies padrão ou identificadores semelhantes e nunca são vinculadas aos seus cofres criptografados ou às credenciais da sua conta Google.",
    analyticsLi1: "Nenhuma Venda ou Compartilhamento de Informações Pessoais: Em conformidade com a Lei de Privacidade do Consumidor da Califórnia (CCPA/CPRA) e outras leis estaduais aplicáveis dos EUA, o HiddenData não vende, aluga nem compartilha suas informações pessoais com terceiros para publicidade comportamental entre contextos.",
    analyticsLi2: "Solicitações de Privacidade: Você pode exercer seus direitos de acesso ou solicitação de exclusão de qualquer correspondência de suporte ou registro de atendimento entrando em contato pelo e-mail support@hiddendata.app.",

    childrenTitle: "1.6 Privacidade de Crianças (Conformidade com a COPPA)",
    childrenP: "O HiddenData não é direcionado a menores de 13 anos (ou menores de 16 anos no Espaço Econômico Europeu) e não coleta intencionalmente informações pessoais deles. Se você tiver menos de 13 anos, não utilize o Software nem nos envie quaisquer informações pessoais.",

    secTermsTitle: "2. Termos de Serviço & Política de Reembolso",
    termsAcceptTitle: "2.1 Aceitação dos Termos",
    termsAcceptP: "Ao baixar, instalar ou utilizar o HiddenData, você concorda com estes Termos de Serviço.",
    
    disclaimerTitle: "2.2 Aviso de Impossibilidade de Recuperação da Senha Mestra (Zero-Knowledge)",
    disclaimerWarning: "⚠️ AVISO CRÍTICO: O HiddenData adota criptografia Zero-Knowledge estrita. Se você esquecer sua senha mestra, tecnicamente NÃO existe nenhuma porta dos fundos ou método de recuperação. A guarda da sua senha é de sua inteira responsabilidade.",
    
    licenseTitle: "2.3 Licença Pro Vitalícia",
    licenseP1: "O HiddenData Pro é oferecido como pagamento único com licença vitalícia (Lifetime License), sem cobranças de assinatura periódica.",
    licenseP2: "Após concluir o pagamento único pela Polar (extensão do Chrome no PC) ou pelo Google Play (app Android), o provedor de pagamento confirma a compra e o Pro é liberado, no PC e no Android, para a conta Google conectada. Em uma compra pela Polar, o e-mail da compra deve ser o mesmo dessa conta Google; uma compra pelo Google Play fica vinculada à sua conta Google no pagamento. É necessário entrar com o Google antes de pagar. O Pro é reverificado a cada 7 dias; sem conexão, continua ativo por até 30 dias após a última verificação bem-sucedida, e é desativado ao sair da conta.",
    licenseVerifyP: "Informações enviadas aos provedores de pagamento: ao iniciar uma compra na extensão do Chrome, o e-mail da sua conta Google é incluído no endereço da página de pagamento da Polar para preencher previamente o e-mail da compra. Para confirmar uma compra pela Polar, a extensão do Chrome envia à Polar a chave de licença e o ID de organização da Polar do HiddenData; ao ativar uma chave, envia também um rótulo de ativação com os primeiros 12 caracteres de um hash unidirecional (SHA-256) do e-mail da sua conta Google. As verificações seguintes enviam a chave de licença, o ID de organização e o ID de ativação. Da mesma forma, para confirmar uma compra pela Polar, o app Android envia à Polar a chave de licença e o ID de organização da Polar do HiddenData; ao ativar uma chave, envia também um rótulo de ativação com os primeiros 12 caracteres de um hash unidirecional (SHA-256) do e-mail da sua conta Google, e as verificações seguintes enviam a chave de licença, o ID de organização e o ID de ativação. Tanto na extensão do Chrome quanto no app Android, o e-mail do comprador devolvido pela Polar é apenas comparado, no seu dispositivo, com a conta Google conectada e não é armazenado. O app Android também entrega ao Google Play um hash unidirecional do e-mail da sua conta Google como identificador de conta da compra. Os arquivos de prova guardados no seu Google Drive também contêm esse hash unidirecional. Essas informações servem apenas para confirmar a compra; o HiddenData não opera nenhum servidor que as receba.",
    
    refundTitle: "2.4 Política de Reembolso (Polar & Google Play)",
    refundP1: "Seguimos integralmente as diretrizes de proteção ao consumidor da Polar (Merchant of Record).",
    refundP2: "Se houver defeito técnico que impeça o funcionamento ou se não estiver satisfeito em até 14 dias após a compra, você poderá solicitar o reembolso integral.",
    refundLi1: "Como solicitar: Envie seu número de pedido (Order ID) e e-mail da compra para support@hiddendata.app.",
    refundLi2: "Restrições: O esquecimento da senha mestra não constitui defeito do software e não qualifica para reembolso.",
    refundLi3: "Compras no Google Play: As compras realizadas pela Google Play Store no Android estão sujeitas às políticas e aos procedimentos padrão de reembolso do Google Play. Para solicitações de reembolso no Android, siga o processo oficial de reembolso no Google Play ou entre em contato conosco informando o número do pedido do Google Play (GPA.xxxx-...) para obter assistência.",
    
    contactTitle: "2.5 Suporte do Desenvolvedor & Contato",
    contactP: "Para dúvidas ou suporte, entre em contato pelo e-mail:",
    contactEmail: "E-mail de suporte oficial: support@hiddendata.app",

    warrantyTitle: "2.6 Isenção de Garantias (\"NO ESTADO EM QUE SE ENCONTRA\" / \"AS-IS\")",
    warrantyP: "O SOFTWARE É FORNECIDO \"NO ESTADO EM QUE SE ENCONTRA\" (\"AS-IS\") E \"CONFORME DISPONÍVEL\" (\"AS-AVAILABLE\"), SEM GARANTIAS DE QUALQUER TIPO, EXPRESSAS OU IMPLÍCITAS, INCLUINDO, SEM LIMITAÇÃO, GARANTIAS IMPLÍCITAS DE COMERCIABILIDADE, ADEQUAÇÃO A UM DETERMINADO FIM, TITULARIDADE OU NÃO VIOLAÇÃO. NÃO GARANTIMOS QUE O SOFTWARE OPERARÁ DE FORMA ININTERRUPTA, LIVRE DE ERROS OU COMPLETAMENTE IMUNE A MALWARE NO DISPOSITIVO, FALHAS DO SISTEMA OPERACIONAL, ATUALIZAÇÕES DE NAVEGADOR OU INTERRUPÇÕES DE SERVIÇOS EM NUVEM DE TERCEIROS (INCLUINDO O GOOGLE DRIVE). VOCÊ RECONHECE QUE UTILIZA O SOFTWARE E ARMAZENA ARQUIVOS CRIPTOGRAFADOS POR SUA CONTA E RISCO EXCLUSIVOS, SENDO O ÚNICO RESPONSÁVEL POR MANTER CÓPIAS DE SEGURANÇA INDEPENDENTES DE SEUS ARQUIVOS CRÍTICOS E DA SUA SENHA MESTRA.",

    liabilityTitle: "2.7 Limitação de Responsabilidade",
    liabilityP1: "ATÉ A EXTENSÃO MÁXIMA PERMITIDA PELA LEI APLICÁVEL, EM NENHUMA HIPÓTESE O HIDDENDATA, SEUS DESENVOLVEDORES OU AFILIADOS SERÃO RESPONSÁVEIS POR QUAISQUER DANOS INDIRETOS, INCIDENTAIS, ESPECIAIS, CONSEQUENCIAIS OU PUNITIVOS, INCLUINDO, SEM LIMITAÇÃO, PERDA DE DADOS, PERDA DE ARQUIVOS DE MÍDIA, LUCROS CESSANTES OU INTERRUPÇÃO DE NEGÓCIOS DECORRENTES DE OU RELACIONADOS AO USO OU À INCAPACIDADE DE USAR O SOFTWARE (INCLUINDO INACESSIBILIDADE PERMANENTE DE DADOS CAUSADA PELO ESQUECIMENTO DA SENHA MESTRA OU PELA EXCLUSÃO DE DADOS LOCAIS DO NAVEGADOR OU APLICATIVO).",
    liabilityP2: "EM NENHUMA HIPÓTESE NOSSA RESPONSABILIDADE TOTAL AGREGADA POR TODAS AS REIVINDICAÇÕES DECORRENTES DE OU RELACIONADAS A ESTES TERMOS OU AO SOFTWARE EXCEDERÁ O VALOR EFETIVAMENTE PAGO POR VOCÊ PELA LICENÇA PRO VITALÍCIA ($8.99 USD), OU ZERO DÓLAR ($0.00) CASO UTILIZE A VERSÃO GRATUITA.",

    exportTitle: "2.8 Controle de Exportação e Conformidade com Sanções",
    exportP: "O Software utiliza algoritmos criptográficos robustos (AES-256-GCM) e pode estar sujeito a leis de controle de exportação e sanções econômicas dos Estados Unidos e de outras jurisdições. Você declara e garante que não está localizado em, sob o controle de, nem é nacional ou residente de qualquer país ou região sujeito a embargos comerciais abrangentes dos EUA, nem consta em qualquer lista de partes restritas do governo dos EUA. Você concorda em não exportar, reexportar ou distribuir o Software em violação das leis de exportação aplicáveis.",

    governingLawTitle: "2.9 Lei Aplicável e Resolução de Disputas",
    governingLawP: "Estes Termos de Serviço e qualquer disputa ou reivindicação decorrente de ou relacionada ao Software serão regidos e interpretados de acordo com as leis da República da Coreia, sem considerar seus princípios de conflito de leis. Qualquer disputa que não possa ser resolvida amigavelmente por meio da nossa equipe de suporte (support@hiddendata.app) será submetida à jurisdição exclusiva dos tribunais competentes da República da Coreia. Na máxima extensão permitida pela lei aplicável, você concorda que quaisquer procedimentos de resolução de disputas serão conduzidos apenas em base individual, e não em ação coletiva, consolidada ou representativa.",

    translationNotice: "Observação: Em caso de qualquer discrepância ou conflito entre as versões traduzidas e a versão em inglês deste documento, a versão em inglês prevalecerá.",
    
    footerTerms: "Termos & Reembolso",
    footerPrivacy: "Política de Privacidade",
    footerChromeStore: "Chrome Web Store",
    footerPlayStore: "Google Play",
    footerCopyright: "© 2026 HiddenData Team. Todos os direitos reservados."
  }
};
