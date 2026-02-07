# 내 이야기를 들어줘!

## 프로젝트 설명
24시간 심리 상담을 해주는 웹페이지입니다. 언제든지 접속하여 자신의 이야기를 나누고 심리적 지원을 받을 수 있습니다.

## 사용 기술
- **HTML**: 웹페이지의 구조를 구성
- **CSS**: 웹페이지의 디자인과 스타일링
- **JavaScript**: 상담 기능과 상호작용 구현

## 파일 구조
```
260207/
├── CLAUDE.md          # 프로젝트 문서 (이 파일)
├── index.html         # 메인 웹페이지
├── styles.css         # 스타일시트
└── script.js          # 자바스크립트 기능
```

## 실행 방법
1. 프로젝트 폴더로 이동
2. `index.html` 파일을 웹브라우저에서 열기
3. 또는 브라우저 주소창에 파일 경로 입력

## 코딩 규칙

### 1. 한국어 주석 사용
```javascript
// 나쁜 예
// Initialize chat system
function init() { ... }

// 좋은 예
// 채팅 시스템 초기화
function init() { ... }
```

### 2. 초보자가 이해하기 쉽게 코드 작성
- 복잡한 로직은 여러 단계로 나누어 작성
- 변수와 함수 이름은 명확하게 작성
- 간단하고 직관적인 구조 유지

### 3. 코드마다 설명 주석 달기
```javascript
// 사용자 메시지를 화면에 표시하는 함수
function displayMessage(message) {
    // 메시지 요소 생성
    const messageElement = document.createElement('div');

    // 메시지 내용 설정
    messageElement.textContent = message;

    // 화면에 추가
    document.getElementById('chat').appendChild(messageElement);
}
```

## 개발 가이드
- 모든 코드는 한글 주석으로 설명
- 함수와 변수명은 의미를 명확히 전달
- 복잡한 기능은 작은 함수로 분리
- 사용자 경험을 최우선으로 고려

## 문의 및 지원
프로젝트 관련 문의사항이나 개선 제안은 언제든지 환영합니다.
