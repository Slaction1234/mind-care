# 24시간 AI 심리상담 웹사이트

Google Gemini API를 활용한 24시간 운영 AI 심리상담 서비스입니다.

## 주요 기능

- **24시간 운영**: 언제든지 상담 가능
- **Google Gemini AI**: 최신 AI 기술로 공감적인 대화 제공
- **완전한 익명성**: 개인정보 수집 없이 브라우저에만 저장
- **위기 상황 감지**: 자살/자해 관련 키워드 감지 시 긴급 연락처 안내
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원

## 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **AI**: Google Gemini API (gemini-pro)
- **Storage**: Local Storage (브라우저)
- **Fonts**: Noto Sans KR (Google Fonts)

## 시작하기

### 1. Gemini API 키 발급

1. [Google AI Studio](https://makersuite.google.com/app/apikey)에 접속합니다
2. "Get API Key" 버튼을 클릭합니다
3. 새 프로젝트를 만들거나 기존 프로젝트를 선택합니다
4. "Create API Key" 버튼을 클릭합니다
5. 생성된 API 키를 복사합니다

### 2. 로컬 실행

#### 방법 1: VS Code Live Server 사용 (권장)

```bash
# VS Code에서 프로젝트 폴더 열기
code /Users/dev/min/260207

# Live Server 확장 설치 후 index.html에서 "Go Live" 클릭
```

#### 방법 2: Python 간이 서버

```bash
# Python 3가 설치되어 있다면
cd /Users/dev/min/260207
python3 -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

#### 방법 3: Node.js http-server

```bash
# Node.js가 설치되어 있다면
npm install -g http-server
cd /Users/dev/min/260207
http-server -p 8000

# 브라우저에서 http://localhost:8000 접속
```

### 3. API 키 설정

1. 웹사이트 접속 후 "지금 상담 시작하기" 버튼 클릭
2. API 키 설정 모달에서 발급받은 키 입력
3. "저장하고 시작하기" 버튼 클릭

## 파일 구조

```
/Users/dev/min/260207/
│
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # 메인 JavaScript
├── config.js           # API 설정 및 유틸리티
├── .env.example        # 환경변수 예시
└── README.md          # 이 파일
```

## API 사용 제한

### 무료 플랜 (Gemini API)

- **분당**: 60회 요청
- **일일**: 1,500회 요청
- **월간**: 1,000,000 토큰

### 주의사항

- API 키는 절대 공개 저장소에 업로드하지 마세요
- 브라우저의 Local Storage에만 저장됩니다
- 정기적으로 API 키를 재생성하는 것을 권장합니다

## 긴급 연락처

### 위기 상황 시 반드시 전문가의 도움을 받으세요

| 기관 | 전화번호 | 운영시간 |
|------|----------|----------|
| 자살예방상담전화 | **1393** | 24시간 |
| 정신건강위기상담전화 | **1577-0199** | 24시간 |
| 청소년전화 | **1388** | 24시간 |
| 생명의전화 | **1588-9191** | 24시간 |

## 면책 조항

이 AI 상담 서비스는 **전문 의료 서비스를 대체하지 않습니다**.

- AI는 정신건강 전문가가 아닙니다
- 의료적 진단이나 처방을 제공할 수 없습니다
- 심각한 정신건강 문제는 반드시 전문가와 상담하세요
- 위기 상황에서는 즉시 긴급 연락처로 전화하세요

## 개인정보 보호

- **서버 저장 없음**: 모든 대화는 브라우저에만 저장됩니다
- **익명 사용**: 개인정보를 수집하지 않습니다
- **API 통신**: Google Gemini API와의 통신만 발생합니다
- **데이터 삭제**: 브라우저 데이터 삭제 시 모든 기록이 사라집니다

## 브라우저 호환성

### 지원 브라우저

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### 필수 기능

- Local Storage
- Fetch API
- ES6+ JavaScript
- CSS Grid & Flexbox

## 주요 기능 상세

### 1. 대화 관리

- 최근 10개 메시지 히스토리 유지
- 자동 저장 (브라우저 닫아도 유지)
- 새 대화 시작 기능
- 대화 기록 완전 삭제 기능

### 2. 위기 상황 감지

감지 키워드:
- 자살, 자해
- 죽고싶다
- 끝내고싶다
- 삶을 포기
- 목숨을 끊다

### 3. 접근성

- ARIA 레이블 지원
- 키보드 네비게이션
- 포커스 관리
- 고대비 모드 지원

## 커스터마이징

### 색상 변경

`styles.css`의 CSS 변수를 수정하세요:

```css
:root {
    --primary-color: #5B8DBE;
    --secondary-color: #8BC6C0;
    /* ... 기타 색상 */
}
```

### AI 응답 설정 변경

`config.js`의 설정을 수정하세요:

```javascript
GENERATION_CONFIG: {
    temperature: 0.7,    // 창의성 (0.0-1.0)
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 1024,
}
```

### 시스템 프롬프트 수정

`config.js`의 `SYSTEM_PROMPT`를 수정하여 AI의 역할을 변경할 수 있습니다.

## 문제 해결

### API 키 오류

```
오류: API 키가 올바르지 않습니다.
해결: API 키를 다시 확인하고 올바르게 입력했는지 확인하세요.
```

### 할당량 초과

```
오류: API 사용량 한도 초과
해결: 잠시 후 다시 시도하거나, Google Cloud Console에서 할당량을 확인하세요.
```

### 대화가 저장되지 않음

```
원인: 브라우저의 Local Storage가 비활성화됨
해결: 브라우저 설정에서 쿠키 및 사이트 데이터를 허용하세요.
```

## 개발 정보

### 코드 스타일

- 모든 주석은 한국어로 작성
- 변수명과 함수명은 명확하게
- 초보자가 이해하기 쉽게 작성

### 향후 개발 계획

- [ ] 다크 모드 추가
- [ ] 대화 내보내기 (JSON/TXT)
- [ ] 음성 입력 지원
- [ ] 다국어 지원
- [ ] PWA 변환 (오프라인 사용)
- [ ] 응답 스트리밍 (타자기 효과)

## 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.

## 기여

버그 리포트나 기능 제안은 환영합니다!

## 제작자

24시간 AI 심리상담 프로젝트

---

**중요**: 이 서비스는 실제 의료 서비스를 대체할 수 없습니다. 심각한 정신건강 문제가 있다면 반드시 전문가의 도움을 받으세요.
# mind-care
