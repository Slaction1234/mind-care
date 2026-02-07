# 빠른 시작 가이드

24시간 AI 심리상담 웹사이트를 5분 안에 시작하는 방법입니다.

## 1단계: API 키 발급 (2분)

1. 브라우저에서 [Google AI Studio](https://makersuite.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. **"Get API Key"** 또는 **"Create API Key"** 버튼 클릭
4. 프로젝트 선택 또는 새로 만들기
5. **API 키 복사** (AIza로 시작하는 문자열)

## 2단계: 웹사이트 실행 (1분)

### 방법 A: VS Code Live Server (가장 쉬움)

```bash
# VS Code로 폴더 열기
code /Users/dev/min/260207

# 우측 하단 "Go Live" 버튼 클릭
# 또는 index.html 우클릭 → "Open with Live Server"
```

### 방법 B: Python 서버

```bash
cd /Users/dev/min/260207
python3 -m http.server 8000
```

그런 다음 브라우저에서 `http://localhost:8000` 접속

### 방법 C: 직접 열기 (비추천)

```bash
# 파일 탐색기에서 index.html 더블클릭
# 또는
open /Users/dev/min/260207/index.html
```

## 3단계: API 키 설정 (1분)

1. 웹사이트에서 **"지금 상담 시작하기"** 버튼 클릭
2. API 키 설정 모달이 나타남
3. 복사한 API 키 붙여넣기
4. **"저장하고 시작하기"** 버튼 클릭

## 4단계: 상담 시작! (즉시)

축하합니다! 이제 AI와 대화를 시작할 수 있습니다.

---

## 문제 해결

### API 키가 작동하지 않아요

- API 키가 `AIza`로 시작하는지 확인
- Google AI Studio에서 API가 활성화되어 있는지 확인
- 브라우저 개발자 도구(F12)의 Console 탭에서 오류 확인

### 웹사이트가 열리지 않아요

- 로컬 서버를 사용하고 있는지 확인
- 방화벽이 포트를 차단하지 않는지 확인
- 다른 포트 번호 사용 (예: 8080, 3000)

### 대화가 저장되지 않아요

- 브라우저 설정에서 쿠키/사이트 데이터 허용 확인
- 시크릿/프라이빗 모드가 아닌지 확인
- Local Storage가 활성화되어 있는지 확인

---

## 다음 단계

- [README.md](README.md) - 전체 문서 읽기
- 설정 커스터마이징 (색상, AI 응답 스타일 등)
- 긴급 연락처 숙지

**즐거운 상담 되세요!** 🧑‍⚕️💙
