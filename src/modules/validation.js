// 유효성 검사 모듈 - 구조분해할당과 화살표 함수 사용

// 정규식 패턴들
export const patterns = {
    studentNumber: /^[A-Za-z]\d{5}$/,
    phoneNumber: /^[0-9-\s]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
}

// 에러 메시지들
export const messages = {
    required: {
        name: '이름을 입력해주세요.',
        studentNumber: '학번을 입력해주세요.',
        address: '주소를 입력해주세요.',
        phoneNumber: '전화번호를 입력해주세요.',
        email: '이메일을 입력해주세요.'
    },
    format: {
        studentNumber: '학번은 영문(1글자) + 숫자(5자리)로 입력해주세요. 예: S12345',
        phoneNumber: '올바른 전화번호 형식이 아닙니다. 예: 010-1234-5678',
        email: '올바른 이메일 형식이 아닙니다. 예: user@example.com'
    }
}

// 개별 필드 검증 함수들 (화살표 함수)
const validators = {
    // 이름 검증
    name: (name) => {
        if (!name || name.trim().length === 0) {
            return { isValid: false, message: messages.required.name, field: 'name' }
        }
        
        if (name.trim().length < 2) {
            return { isValid: false, message: '이름은 최소 2글자 이상이어야 합니다.', field: 'name' }
        }
        
        return { isValid: true }
    },
    
    // 학번 검증
    studentNumber: (studentNumber) => {
        if (!studentNumber || studentNumber.trim().length === 0) {
            return { isValid: false, message: messages.required.studentNumber, field: 'studentNumber' }
        }
        
        if (!patterns.studentNumber.test(studentNumber.trim())) {
            return { isValid: false, message: messages.format.studentNumber, field: 'studentNumber' }
        }
        
        return { isValid: true }
    },
    
    // 주소 검증
    address: (address) => {
        if (!address || address.trim().length === 0) {
            return { isValid: false, message: messages.required.address, field: 'address' }
        }
        
        if (address.trim().length < 5) {
            return { isValid: false, message: '주소는 최소 5글자 이상 입력해주세요.', field: 'address' }
        }
        
        return { isValid: true }
    },
    
    // 전화번호 검증
    phoneNumber: (phoneNumber) => {
        if (!phoneNumber || phoneNumber.trim().length === 0) {
            return { isValid: false, message: messages.required.phoneNumber, field: 'phoneNumber' }
        }
        
        if (!patterns.phoneNumber.test(phoneNumber.trim())) {
            return { isValid: false, message: messages.format.phoneNumber, field: 'phoneNumber' }
        }
        
        return { isValid: true }
    },
    
    // 이메일 검증
    email: (email) => {
        if (!email || email.trim().length === 0) {
            return { isValid: false, message: messages.required.email, field: 'email' }
        }
        
        if (!patterns.email.test(email.trim())) {
            return { isValid: false, message: messages.format.email, field: 'email' }
        }
        
        return { isValid: true }
    }
}

// 메인 검증 함수 - 구조분해할당 사용
export const validateStudent = (student) => {
    if (!student) {
        return { isValid: false, message: '학생 데이터가 필요합니다.' }
    }
    
    // 구조분해할당으로 데이터 추출
    const { name, studentNumber, detailRequest } = student
    
    // 기본 필드 검증
    const nameResult = validators.name(name)
    if (!nameResult.isValid) {
        return nameResult
    }
    
    const studentNumberResult = validators.studentNumber(studentNumber)
    if (!studentNumberResult.isValid) {
        return studentNumberResult
    }
    
    // detailRequest가 있는 경우 세부 검증
    if (detailRequest) {
        const { address, phoneNumber, email } = detailRequest
        
        const addressResult = validators.address(address)
        if (!addressResult.isValid) {
            return addressResult
        }
        
        const phoneResult = validators.phoneNumber(phoneNumber)
        if (!phoneResult.isValid) {
            return phoneResult
        }
        
        const emailResult = validators.email(email)
        if (!emailResult.isValid) {
            return emailResult
        }
    }
    
    // 모든 검증을 통과한 경우
    return { isValid: true }
}

// 실시간 검증 함수 (입력 중 검증용)
export const validateField = (fieldName, value) => {
    const validator = validators[fieldName]
    if (!validator) {
        return { isValid: true, message: '알 수 없는 필드입니다.' }
    }
    
    return validator(value)
}