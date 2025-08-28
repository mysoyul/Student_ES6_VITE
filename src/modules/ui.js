// UI 관리 모듈 - 구조분해할당과 화살표 함수 사용

// 메시지 타입과 스타일 매핑 (구조분해할당)
const messageStyles = {
    success: {
        color: '#28a745',
        backgroundColor: '#d4edda',
        borderColor: '#c3e6cb',
        borderLeft: '4px solid #28a745'
    },
    error: {
        color: '#dc3545',
        backgroundColor: '#f8d7da',
        borderColor: '#f5c6cb',
        borderLeft: '4px solid #dc3545'
    },
    info: {
        color: '#007bff',
        backgroundColor: '#d1ecf1',
        borderColor: '#bee5eb',
        borderLeft: '4px solid #007bff'
    },
    warning: {
        color: '#ffc107',
        backgroundColor: '#fff3cd',
        borderColor: '#ffeaa7',
        borderLeft: '4px solid #ffc107'
    }
}

// UI 상태 관리를 위한 객체
const uiState = {
    messageTimer: null,
    isLoading: false,
    currentMessage: null
}

// 메시지 표시 시간 설정 (구조분해할당)
const { SUCCESS_DURATION = 3000, ERROR_DURATION = 5000, INFO_DURATION = 4000 } = {}

// UI 서비스 객체
export const uiService = {
    // 성공 메시지 표시 (화살표 함수)
    showSuccess: (message, duration = SUCCESS_DURATION) => {
        uiService.showMessage(message, 'success', duration)
    },
    
    // 에러 메시지 표시 (화살표 함수)
    showError: (message, duration = ERROR_DURATION) => {
        uiService.showMessage(message, 'error', duration)
    },
    
    // 정보 메시지 표시 (화살표 함수)
    showInfo: (message, duration = INFO_DURATION) => {
        uiService.showMessage(message, 'info', duration)
    },
    
    // 일반 메시지 표시 함수 (구조분해할당 활용)
    showMessage: (message, type = 'info', duration = INFO_DURATION) => {
        const errorSpan = document.getElementById('formError')
        if (!errorSpan) return
        
        // 기존 타이머 제거
        uiService.clearMessageTimer()
        
        // 메시지 스타일 가져오기 (구조분해할당)
        const styles = messageStyles[type] || messageStyles.info
        const { color, backgroundColor, borderColor, borderLeft } = styles
        
        // 메시지 설정
        errorSpan.textContent = message
        errorSpan.style.display = 'block'
        
        // 스타일 적용 (Object.assign 사용)
        Object.assign(errorSpan.style, {
            color,
            backgroundColor,
            borderColor,
            borderLeft,
            padding: '12px 16px',
            borderRadius: '4px',
            marginTop: '10px',
            border: `1px solid ${borderColor}`
        })
        
        // 애니메이션 클래스 추가
        errorSpan.classList.add('fade-in')
        
        // 상태 업데이트
        uiState.currentMessage = { message, type, timestamp: Date.now() }
        
        // 자동 숨김 타이머 설정
        if (duration > 0) {
            uiState.messageTimer = setTimeout(() => {
                uiService.hideMessage()
            }, duration)
        }
    },
    
    // 메시지 숨기기 (화살표 함수)
    hideMessage: () => {
        const errorSpan = document.getElementById('formError')
        if (!errorSpan) return
        
        errorSpan.style.display = 'none'
        errorSpan.classList.remove('fade-in')
        
        // 스타일 초기화 (구조분해할당)
        const styleProps = ['backgroundColor', 'borderColor', 'borderLeft', 'border']
        styleProps.forEach(prop => {
            errorSpan.style[prop] = ''
        })
        
        uiService.clearMessageTimer()
        uiState.currentMessage = null
    },
    
    // 메시지 타이머 해제 (화살표 함수)
    clearMessageTimer: () => {
        if (uiState.messageTimer) {
            clearTimeout(uiState.messageTimer)
            uiState.messageTimer = null
        }
    },
    
    // 버튼 상태 관리 (구조분해할당과 화살표 함수)
    setButtonState: (button, isLoading = false, text = '') => {
        if (!button) return
        
        // 로딩 상태 업데이트
        uiState.isLoading = isLoading
        
        // 버튼 속성 설정 (구조분해할당)
        const buttonProps = {
            disabled: isLoading,
            textContent: text || button.textContent
        }
        
        Object.assign(button, buttonProps)
        
        // 스타일 설정 (구조분해할당)
        const buttonStyles = isLoading 
            ? { opacity: '0.7', cursor: 'not-allowed', pointerEvents: 'none' }
            : { opacity: '1', cursor: 'pointer', pointerEvents: 'auto' }
            
        Object.assign(button.style, buttonStyles)
        
        // 로딩 중일 때 클래스 추가
        button.classList.toggle('loading', isLoading)
    },
    
    // 입력 필드 하이라이트 (화살표 함수)
    highlightField: (fieldName, type = 'error') => {
        const field = document.querySelector(`[name="${fieldName}"]`)
        if (!field) return
        
        // 하이라이트 스타일 매핑
        const highlightStyles = {
            error: {
                borderColor: '#dc3545',
                boxShadow: '0 0 5px rgba(220, 53, 69, 0.3)'
            },
            success: {
                borderColor: '#28a745',
                boxShadow: '0 0 5px rgba(40, 167, 69, 0.3)'
            },
            warning: {
                borderColor: '#ffc107',
                boxShadow: '0 0 5px rgba(255, 193, 7, 0.3)'
            }
        }
        
        const styles = highlightStyles[type] || highlightStyles.error
        Object.assign(field.style, styles)
        
        // 3초 후 원래 스타일로 복원
        setTimeout(() => {
            field.style.borderColor = ''
            field.style.boxShadow = ''
        }, 3000)
    },
    
    // 모달 다이얼로그 표시 (고급 기능)
    showModal: ({ title, message, type = 'info', buttons = ['확인'] }) => {
        return new Promise((resolve) => {
            // 모달 HTML 생성
            const modal = document.createElement('div')
            modal.className = 'modal-overlay'
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
            `
            
            const modalContent = document.createElement('div')
            modalContent.className = 'modal-content'
            modalContent.style.cssText = `
                background: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                max-width: 400px;
                width: 90%;
                text-align: center;
            `
            
            // 모달 내용 구성 (구조분해할당)
            const { color: titleColor } = messageStyles[type] || messageStyles.info
            
            modalContent.innerHTML = `
                <h3 style="color: ${titleColor}; margin-top: 0;">${title}</h3>
                <p style="margin: 15px 0; line-height: 1.5;">${message}</p>
                <div class="modal-buttons" style="margin-top: 20px;">
                    ${buttons.map(btn => 
                        `<button class="modal-btn" style="margin: 0 5px; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; background: #007bff; color: white;">${btn}</button>`
                    ).join('')}
                </div>
            `
            
            modal.appendChild(modalContent)
            document.body.appendChild(modal)
            
            // 버튼 이벤트 처리 (화살표 함수)
            const modalButtons = modalContent.querySelectorAll('.modal-btn')
            modalButtons.forEach((btn, index) => {
                btn.addEventListener('click', () => {
                    document.body.removeChild(modal)
                    resolve(buttons[index])
                })
            })
            
            // 배경 클릭시 닫기
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    document.body.removeChild(modal)
                    resolve(null)
                }
            })
        })
    },
    
    // 로딩 스피너 표시/숨김 (화살표 함수)
    toggleLoadingSpinner: (show = true) => {
        const spinnerId = 'global-loading-spinner'
        let spinner = document.getElementById(spinnerId)
        
        if (show && !spinner) {
            spinner = document.createElement('div')
            spinner.id = spinnerId
            spinner.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(255, 255, 255, 0.9);
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                z-index: 999;
                display: flex;
                flex-direction: column;
                align-items: center;
            `
            
            spinner.innerHTML = `
                <div style="
                    width: 40px;
                    height: 40px;
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #007bff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                "></div>
                <p style="margin-top: 10px; color: #555;">처리 중...</p>
            `
            
            // 스타일 추가 (한번만)
            if (!document.querySelector('#spinner-keyframes')) {
                const style = document.createElement('style')
                style.id = 'spinner-keyframes'
                style.textContent = `
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `
                document.head.appendChild(style)
            }
            
            document.body.appendChild(spinner)
        } else if (!show && spinner) {
            spinner.remove()
        }
    },
    
    // 현재 메시지 정보 조회 (화살표 함수)
    getCurrentMessage: () => uiState.currentMessage,
    
    // UI 상태 조회 (화살표 함수)
    getUIState: () => ({ ...uiState }),
    
    // 폼 검증 시각적 피드백 (화살표 함수)
    showFieldValidation: (fieldName, isValid, message = '') => {
        const field = document.querySelector(`[name="${fieldName}"]`)
        if (!field) return
        
        // 기존 에러 메시지 제거
        const existingError = field.parentNode.querySelector('.field-error')
        if (existingError) {
            existingError.remove()
        }
        
        if (isValid) {
            uiService.highlightField(fieldName, 'success')
        } else {
            uiService.highlightField(fieldName, 'error')
            
            // 에러 메시지 표시
            if (message) {
                const errorDiv = document.createElement('div')
                errorDiv.className = 'field-error'
                errorDiv.style.cssText = `
                    color: #dc3545;
                    font-size: 12px;
                    margin-top: 5px;
                `
                errorDiv.textContent = message
                field.parentNode.appendChild(errorDiv)
            }
        }
    }
}