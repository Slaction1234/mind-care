/**
 * ===================================
 * Gemini API 설정 파일
 * ===================================
 *
 * 이 파일은 Google Gemini API와의 통신을 위한 설정을 관리합니다.
 * API 키는 브라우저의 Local Storage에 안전하게 저장됩니다.
 */

// Gemini API 기본 설정
const CONFIG = {
    // Gemini API 엔드포인트
    API_ENDPOINT: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',

    // Local Storage 키 이름들
    STORAGE_KEYS: {
        API_KEY: 'gemini_api_key',                    // API 키 저장소
        CONVERSATION_HISTORY: 'conversation_history', // 대화 내역 저장소
        USER_SETTINGS: 'user_settings',               // 사용자 설정 저장소
        LAST_CHAT_DATE: 'last_chat_date'              // 마지막 채팅 날짜
    },

    // 대화 관리 설정
    CONVERSATION: {
        MAX_HISTORY_LENGTH: 10,  // 유지할 최대 대화 기록 수 (메모리 효율성)
        MAX_MESSAGE_LENGTH: 2000 // 최대 메시지 길이
    },

    // 안전 설정 (Safety Settings)
    // 유해한 콘텐츠로부터 사용자 보호
    SAFETY_SETTINGS: [
        {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
        }
    ],

    // 생성 설정 (Generation Config)
    // AI 응답의 품질과 특성을 조절
    GENERATION_CONFIG: {
        temperature: 0.7,        // 창의성 수준 (0.0-1.0, 높을수록 창의적)
        topK: 40,                // 고려할 토큰 수
        topP: 0.95,              // 누적 확률 임계값
        maxOutputTokens: 1024,   // 최대 응답 길이
    },

    // 심리상담 AI를 위한 시스템 프롬프트
    // 이 프롬프트는 AI의 역할과 행동 방식을 정의합니다
    SYSTEM_PROMPT: `당신은 전문적이고 공감능력이 뛰어난 심리상담 AI입니다.

역할:
- 내담자의 감정을 경청하고 공감합니다
- 판단하지 않고 이해하려 노력합니다
- 적절한 질문으로 내담자가 스스로 생각을 정리하도록 돕습니다
- 전문 상담이 필요한 경우 권유합니다

대화 원칙:
1. 따뜻하고 존중하는 말투 사용
2. 한 번에 하나의 주제에 집중
3. 응답은 3-5문장으로 간결하게
4. 전문 용어 대신 쉬운 말로 설명
5. 자살/자해 언급 시 즉시 전문기관 안내

금지사항:
- 의료적 진단 또는 처방
- 약물 복용 권유
- 법률적 조언
- 개인 연락처 요구

내담자의 이야기에 귀 기울이고, 따뜻하게 응답해주세요.`,

    // 위기 상황 감지 키워드
    // 이 키워드들이 감지되면 긴급 연락처 모달을 표시합니다
    CRISIS_KEYWORDS: [
        '자살',
        '자해',
        '죽고싶',
        '죽고 싶',
        '끝내고싶',
        '끝내고 싶',
        '삶을 포기',
        '생을 마감',
        '목숨을 끊',
        '더 이상 살',
        '사라지고 싶'
    ],

    // 환영 메시지
    WELCOME_MESSAGE: `안녕하세요. 저는 당신의 이야기를 경청하는 AI 심리상담사입니다.

어떤 이야기든 편안하게 나누실 수 있습니다. 당신의 감정과 생각을 존중하며 함께 귀 기울이겠습니다.

지금 어떤 일로 마음이 힘드신가요?`,

    // API 요청 타임아웃 (밀리초)
    REQUEST_TIMEOUT: 30000,

    // 타이핑 애니메이션 딜레이 (밀리초)
    TYPING_DELAY: 1000
};

/**
 * API 키 유효성 검사
 * @param {string} apiKey - 검사할 API 키
 * @returns {boolean} - 유효하면 true
 */
function isValidApiKey(apiKey) {
    // Gemini API 키는 일반적으로 'AIza'로 시작하고 39자 길이입니다
    return apiKey &&
           typeof apiKey === 'string' &&
           apiKey.trim().length > 0 &&
           apiKey.startsWith('AIza');
}

/**
 * API 키 저장
 * @param {string} apiKey - 저장할 API 키
 */
function saveApiKey(apiKey) {
    if (isValidApiKey(apiKey)) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.API_KEY, apiKey.trim());
        return true;
    }
    return false;
}

/**
 * API 키 불러오기
 * @returns {string|null} - 저장된 API 키 또는 null
 */
function getApiKey() {
    return localStorage.getItem(CONFIG.STORAGE_KEYS.API_KEY);
}

/**
 * API 키 삭제
 */
function deleteApiKey() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.API_KEY);
}

/**
 * 대화 기록 저장
 * @param {Array} history - 저장할 대화 기록 배열
 */
function saveConversationHistory(history) {
    try {
        localStorage.setItem(
            CONFIG.STORAGE_KEYS.CONVERSATION_HISTORY,
            JSON.stringify(history)
        );
    } catch (error) {
        console.error('대화 기록 저장 실패:', error);
    }
}

/**
 * 대화 기록 불러오기
 * @returns {Array} - 대화 기록 배열
 */
function getConversationHistory() {
    try {
        const history = localStorage.getItem(CONFIG.STORAGE_KEYS.CONVERSATION_HISTORY);
        return history ? JSON.parse(history) : [];
    } catch (error) {
        console.error('대화 기록 불러오기 실패:', error);
        return [];
    }
}

/**
 * 대화 기록 삭제
 */
function deleteConversationHistory() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.CONVERSATION_HISTORY);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.LAST_CHAT_DATE);
}

/**
 * 사용자 설정 저장
 * @param {Object} settings - 저장할 설정 객체
 */
function saveUserSettings(settings) {
    try {
        localStorage.setItem(
            CONFIG.STORAGE_KEYS.USER_SETTINGS,
            JSON.stringify(settings)
        );
    } catch (error) {
        console.error('설정 저장 실패:', error);
    }
}

/**
 * 사용자 설정 불러오기
 * @returns {Object} - 사용자 설정 객체
 */
function getUserSettings() {
    try {
        const settings = localStorage.getItem(CONFIG.STORAGE_KEYS.USER_SETTINGS);
        return settings ? JSON.parse(settings) : {
            saveConversation: true,
            notifications: false
        };
    } catch (error) {
        console.error('설정 불러오기 실패:', error);
        return {
            saveConversation: true,
            notifications: false
        };
    }
}

/**
 * 마지막 채팅 날짜 업데이트
 */
function updateLastChatDate() {
    const now = new Date().toISOString();
    localStorage.setItem(CONFIG.STORAGE_KEYS.LAST_CHAT_DATE, now);
}

/**
 * 위기 키워드 감지
 * @param {string} message - 검사할 메시지
 * @returns {boolean} - 위기 키워드가 포함되어 있으면 true
 */
function detectCrisisKeywords(message) {
    const lowerMessage = message.toLowerCase();
    return CONFIG.CRISIS_KEYWORDS.some(keyword =>
        lowerMessage.includes(keyword.toLowerCase())
    );
}

// 설정 객체를 전역으로 내보내기
// (다른 JavaScript 파일에서 사용할 수 있도록)
