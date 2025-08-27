// UI 관리 모듈 - 구조분해할당과 화살표 함수 사용

// 메시지 스타일 설정
const messageStyles = {
    success: {
        color: '#28a745',
        backgroundColor: '#d4edda',
        borderColor: '#c3e6cb'
    },
    error: {
        color: '#dc3545',
        backgroundColor: '#f8d7da',
        borderColor: '#f5c6cb'
    }
}

// UI 상태 관리
let messageTimer = null

// UI 서비스 객체
export const uiService = {
    // 성공 메시지 표시 (화살표 함수)
    showSuccess: (message) => {
        uiService.showMessage(message, 'success')
    },
    
    // 에러 메시지 표시 (화살표 함수)
    showError: (message) => {
        uiService.showMessage(message, 'error')
    },
    
    // 메시지 표시 함수 (구조분해할당 활용)
    showMessage: (message, type = 'error') => {
        const errorSpan = document.getElementById('formError')
        if (!errorSpan) return
        
        // 기존 타이머 제거
        uiService.clearMessageTimer()
        
        // 스타일 가져오기 (구조분해할당)
        const { color, backgroundColor, borderColor } = messageStyles[type] || messageStyles.error
        
        // 메시지 설정
        errorSpan.textContent = message
        errorSpan.style.display = 'block'
        errorSpan.style.color = color
        errorSpan.style.backgroundColor = backgroundColor
        errorSpan.style.borderColor = borderColor
        
        // 자동 숨김 타이머 설정
        const duration = type === 'success' ? 3000 : 5000
        messageTimer = setTimeout(() => {
            uiService.hideMessage()
        }, duration)
    },
    
    // 메시지 숨기기 (화살표 함수)
    hideMessage: () => {
        const errorSpan = document.getElementById('formError')
        if (!errorSpan) return
        
        errorSpan.style.display = 'none'
        errorSpan.style.backgroundColor = ''
        errorSpan.style.borderColor = ''
        
        uiService.clearMessageTimer()
    },
    
    // 메시지 타이머 해제 (화살표 함수)
    clearMessageTimer: () => {
        if (messageTimer) {
            clearTimeout(messageTimer)
            messageTimer = null
        }
    },
    
    // 버튼 로딩 상태 관리 (구조분해할당)
    setButtonLoading: (button, isLoading = false, text = '') => {
        if (!button) return
        
        // 버튼 속성 설정
        button.disabled = isLoading
        
        if (text) {
            button.textContent = text
        }
        
        // 로딩 중일 때 스타일 변경
        if (isLoading) {
            button.style.opacity = '0.7'
            button.style.cursor = 'not-allowed'
        } else {
            button.style.opacity = '1'
            button.style.cursor = 'pointer'
        }
    }
}