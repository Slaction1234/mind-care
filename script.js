/**
 * ===================================
 * 24시간 AI 심리상담 메인 스크립트
 * ===================================
 */

// 전역 변수
let conversationHistory = [];
let isWaitingForResponse = false;

// DOM 요소 참조
const heroSection = document.getElementById('hero');
const featuresSection = document.getElementById('features');
const safetySection = document.getElementById('safety');
const startChatBtn = document.getElementById('startChatBtn');
const chatInterface = document.getElementById('chatInterface');
const messagesArea = document.getElementById('messagesArea');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const settingsBtn = document.getElementById('settingsBtn');
const newChatBtn = document.getElementById('newChatBtn');
const deleteChatBtn = document.getElementById('deleteChatBtn');
const apiKeyModal = document.getElementById('apiKeyModal');
const crisisModal = document.getElementById('crisisModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const apiKeyError = document.getElementById('apiKeyError');
const closeCrisisBtn = document.getElementById('closeCrisisBtn');

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('24시간 AI 심리상담 시작');
    loadConversationHistory();
    setupEventListeners();
    checkApiKey();
});

// 이벤트 리스너 설정
function setupEventListeners() {
    startChatBtn.addEventListener('click', startChat);
    sendBtn.addEventListener('click', handleSendMessage);
    messageInput.addEventListener('keydown', handleKeyPress);
    messageInput.addEventListener('input', handleInputChange);
    settingsBtn.addEventListener('click', openApiKeyModal);
    newChatBtn.addEventListener('click', startNewConversation);
    deleteChatBtn.addEventListener('click', handleDeleteChat);
    closeModalBtn.addEventListener('click', closeApiKeyModal);
    saveApiKeyBtn.addEventListener('click', handleSaveApiKey);
    closeCrisisBtn.addEventListener('click', closeCrisisModal);
    modalOverlay.addEventListener('click', function() {
        closeApiKeyModal();
        closeCrisisModal();
    });
}

function checkApiKey() {
    const apiKey = getApiKey();
    if (!apiKey) {
        console.log('API 키가 설정되지 않았습니다.');
    }
}

function startChat() {
    const apiKey = getApiKey();
    if (!apiKey) {
        openApiKeyModal();
        return;
    }
    heroSection.classList.add('hidden');
    featuresSection.classList.add('hidden');
    safetySection.classList.add('hidden');
    chatInterface.classList.remove('hidden');

    if (conversationHistory.length === 0) {
        displayWelcomeMessage();
    } else {
        restoreConversation();
    }
    messageInput.focus();
}

function displayWelcomeMessage() {
    const welcomeMsg = {
        role: 'model',
        parts: [{ text: CONFIG.WELCOME_MESSAGE }]
    };
    conversationHistory.push(welcomeMsg);
    displayMessage(CONFIG.WELCOME_MESSAGE, 'ai');
    saveConversationHistory(conversationHistory);
}

function restoreConversation() {
    conversationHistory.forEach(msg => {
        const text = msg.parts[0].text;
        const role = msg.role === 'user' ? 'user' : 'ai';
        displayMessage(text, role, false);
    });
    scrollToBottom();
}

function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
}

function handleInputChange() {
    const message = messageInput.value.trim();
    sendBtn.disabled = message.length === 0 || isWaitingForResponse;
    autoResizeTextarea();
}

function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
}

async function handleSendMessage() {
    const message = messageInput.value.trim();
    if (!message || isWaitingForResponse) return;

    const apiKey = getApiKey();
    if (!apiKey) {
        openApiKeyModal();
        return;
    }

    if (detectCrisisKeywords(message)) {
        openCrisisModal();
    }

    displayMessage(message, 'user');
    conversationHistory.push({
        role: 'user',
        parts: [{ text: message }]
    });

    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendBtn.disabled = true;
    isWaitingForResponse = true;
    showTypingIndicator();

    try {
        const aiResponse = await sendMessageToGemini(message, apiKey);
        hideTypingIndicator();
        displayMessage(aiResponse, 'ai');
        conversationHistory.push({
            role: 'model',
            parts: [{ text: aiResponse }]
        });
        trimConversationHistory();
        saveConversationHistory(conversationHistory);
        updateLastChatDate();
    } catch (error) {
        hideTypingIndicator();
        handleApiError(error);
    } finally {
        isWaitingForResponse = false;
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

async function sendMessageToGemini(userMessage, apiKey) {
    const url = `${CONFIG.API_ENDPOINT}?key=${apiKey}`;
    let contents = [...conversationHistory];

    if (contents.length === 1) {
        contents.unshift({
            role: 'user',
            parts: [{ text: CONFIG.SYSTEM_PROMPT }]
        });
        contents.push({
            role: 'model',
            parts: [{ text: '네, 이해했습니다. 따뜻하고 공감적인 심리상담을 제공하겠습니다.' }]
        });
    }

    const requestBody = {
        contents: contents,
        safetySettings: CONFIG.SAFETY_SETTINGS,
        generationConfig: CONFIG.GENERATION_CONFIG
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        throw new Error(`API 오류: ${response.status}`);
    }

    const data = await response.json();
    if (!data.candidates || data.candidates.length === 0) {
        throw new Error('API 응답이 비어있습니다.');
    }
    if (data.candidates[0].finishReason === 'SAFETY') {
        throw new Error('안전 필터에 의해 차단되었습니다.');
    }
    return data.candidates[0].content.parts[0].text;
}

function displayMessage(text, role, animate = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.textContent = text;
    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = getCurrentTime();
    contentDiv.appendChild(textDiv);
    contentDiv.appendChild(timeSpan);
    messageDiv.appendChild(contentDiv);
    messagesArea.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai';
    typingDiv.id = 'typingIndicator';
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    contentDiv.appendChild(typingIndicator);
    typingDiv.appendChild(contentDiv);
    messagesArea.appendChild(typingDiv);
    scrollToBottom();
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) typingIndicator.remove();
}

function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function scrollToBottom() {
    setTimeout(() => {
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }, 100);
}

function trimConversationHistory() {
    const maxLength = CONFIG.CONVERSATION.MAX_HISTORY_LENGTH;
    if (conversationHistory.length > maxLength + 1) {
        conversationHistory = [
            conversationHistory[0],
            ...conversationHistory.slice(-(maxLength))
        ];
    }
}

function loadConversationHistory() {
    conversationHistory = getConversationHistory();
    console.log(`${conversationHistory.length}개의 저장된 메시지`);
}

function startNewConversation() {
    if (!confirm('새 대화를 시작하시겠습니까?')) return;
    conversationHistory = [];
    messagesArea.innerHTML = '';
    displayWelcomeMessage();
    messageInput.focus();
}

function handleDeleteChat() {
    if (!confirm('모든 대화 기록을 삭제하시겠습니까?')) return;
    deleteConversationHistory();
    conversationHistory = [];
    messagesArea.innerHTML = '';
    alert('대화 기록이 삭제되었습니다.');
}

function handleApiError(error) {
    let errorMessage = '일시적인 오류가 발생했습니다.';
    if (error.message.includes('401')) {
        errorMessage = 'API 키가 올바르지 않습니다.';
        openApiKeyModal();
    } else if (error.message.includes('429')) {
        errorMessage = 'API 사용량 한도 초과. 잠시 후 다시 시도해주세요.';
    }
    displayMessage(errorMessage, 'ai');
}

function openApiKeyModal() {
    apiKeyModal.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
    const currentKey = getApiKey();
    if (currentKey) apiKeyInput.value = currentKey;
    apiKeyInput.focus();
}

function closeApiKeyModal() {
    apiKeyModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
    apiKeyError.classList.add('hidden');
    apiKeyInput.value = '';
}

function handleSaveApiKey() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        showApiKeyError('API 키를 입력해주세요.');
        return;
    }
    if (!isValidApiKey(apiKey)) {
        showApiKeyError('올바른 Gemini API 키가 아닙니다.');
        return;
    }
    saveApiKey(apiKey);
    closeApiKeyModal();
    alert('API 키가 저장되었습니다.');
    if (heroSection && !heroSection.classList.contains('hidden')) {
        startChat();
    }
}

function showApiKeyError(message) {
    apiKeyError.textContent = message;
    apiKeyError.classList.remove('hidden');
}

function openCrisisModal() {
    crisisModal.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
}

function closeCrisisModal() {
    crisisModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
}

window.addEventListener('beforeunload', function() {
    if (conversationHistory.length > 0) {
        saveConversationHistory(conversationHistory);
    }
});

console.log('스크립트 로드 완료');
