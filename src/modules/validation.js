// 유효성 검사 모듈 - 구조분해할당과 화살표 함수 사용

// 정규식 패턴들 (구조분해할당으로 내보내기)
export const patterns = {
    studentNumber: /^[A-Za-z]\d{5}$/,
    phoneNumber: /^[0-9-\s]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    // 추가 패턴들
    koreanName: /^[가-힣]{2,4}$/,
    englishName: /^[A-Za-z\s]{2,20}$/,
    strongPhoneNumber: /^01[0-9]-\d{3,4}-\d{4}$/
}

// 에러 메시지들 (구조분해할당으로 관리)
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
        email: '올바른 이메일 형식이 아닙니다. 예: user@example.com',
        koreanName: '한글 이름은 2-4글자로 입력해주세요.',
        englishName: '영문 이름은 2-20글자로 입력해주세요.'
    },
    length: {
        nameTooShort: '이름은 최소 2글자 이상이어야 합니다.',
        nameTooLong: '이름은 최대 20글자까지 입력 가능합니다.',
        addressTooShort: '주소는 최소 5글자 이상 입력해주세요.'
    }
}

// 개별 필드 검증 함수들 (화살표 함수)
const validators = {
    // 이름 검증 (구조분해할당)
    name: (name) => {
        if (!name?.trim()) {
            return { isValid: false, message: messages.required.name, field: 'name' }
        }
        
        const trimmedName = name.trim()
        
        // 길이 체크
        if (trimmedName.length < 2) {
            return { isValid: false, message: messages.length.nameTooShort, field: 'name' }
        }
        
        if (trimmedName.length > 20) {
            return { isValid: false, message: messages.length.nameTooLong, field: 'name' }
        }
        
        return { isValid: true }
    },
    
    // 학번 검증 (화살표 함수)
    studentNumber: (studentNumber) => {
        if (!studentNumber?.trim()) {
            return { isValid: false, message: messages.required.studentNumber, field: 'studentNumber' }
        }
        
        if (!patterns.studentNumber.test(studentNumber.trim())) {
            return { isValid: false, message: messages.format.studentNumber, field: 'studentNumber' }
        }
        
        return { isValid: true }
    },
    
    // 주소 검증
    address: (address) => {
        if (!address?.trim()) {
            return { isValid: false, message: messages.required.address, field: 'address' }
        }
        
        if (address.trim().length < 5) {
            return { isValid: false, message: messages.length.addressTooShort, field: 'address' }
        }
        
        return { isValid: true }
    },
    
    // 전화번호 검증
    phoneNumber: (phoneNumber) => {
        if (!phoneNumber?.trim()) {
            return { isValid: false, message: messages.required.phoneNumber, field: 'phoneNumber' }
        }
        
        // 기본 패턴 체크
        if (!patterns.phoneNumber.test(phoneNumber.trim())) {
            return { isValid: false, message: messages.format.phoneNumber, field: 'phoneNumber' }
        }
        
        return { isValid: true }
    },
    
    // 이메일 검증
    email: (email) => {
        if (!email?.trim()) {
            return { isValid: false, message: messages.required.email, field: 'email' }
        }
        
        if (!patterns.email.test(email.trim())) {
            return { isValid: false, message: messages.format.email, field: 'email' }
        }
        
        return { isValid: true }
    },
    
    // 생년월일 검증 (선택 사항)
    dateOfBirth: (dateOfBirth) => {
        if (!dateOfBirth) {
            return { isValid: true } // 선택 사항이므로 빈 값도 허용
        }
        
        const date = new Date(dateOfBirth)
        const now = new Date()
        
        // 유효한 날짜인지 확인
        if (isNaN(date.getTime())) {
            return { isValid: false, message: '올바른 날짜를 입력해주세요.', field: 'dateOfBirth' }
        }
        
        // 미래 날짜인지 확인
        if (date > now) {
            return { isValid: false, message: '생년월일은 오늘 이전 날짜여야 합니다.', field: 'dateOfBirth' }
        }
        
        // 너무 과거인지 확인 (100년 전)
        const hundredYearsAgo = new Date(now.getFullYear() - 100, now.getMonth(), now.getDate())
        if (date < hundredYearsAgo) {
            return { isValid: false, message: '생년월일을 다시 확인해주세요.', field: 'dateOfBirth' }
        }
        
        return { isValid: true }
    }
}

// 메인 검증 함수 - 구조분해할당과 화살표 함수 사용
export const validateStudent = (student) => {
    if (!student) {
        return { isValid: false, message: '학생 데이터가 필요합니다.' }
    }
    
    // 구조분해할당으로 데이터 추출
    const { name, studentNumber, detailRequest = {} } = student
    const { address, phoneNumber, email, dateOfBirth } = detailRequest
    
    // 검증할 필드들과 값들을 배열로 정의 (구조분해할당 활용)
    const validations = [
        { validator: validators.name, value: name },
        { validator: validators.studentNumber, value: studentNumber },
        { validator: validators.address, value: address },
        { validator: validators.phoneNumber, value: phoneNumber },
        { validator: validators.email, value: email },
        { validator: validators.dateOfBirth, value: dateOfBirth }
    ]
    
    // 각 검증 실행 (화살표 함수 사용)
    const failedValidation = validations.find(({ validator, value }) => {
        const result = validator(value)
        return !result.isValid
    })
    
    // 실패한 검증이 있으면 반환
    if (failedValidation) {
        return failedValidation.validator(failedValidation.value)
    }
    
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

// 복합 검증 함수 (여러 조건을 동시에 체크)
export const validateStudentAdvanced = (student) => {
    const basicValidation = validateStudent(student)
    
    if (!basicValidation.isValid) {
        return basicValidation
    }
    
    // 추가 고급 검증 로직
    const { name, studentNumber } = student
    
    // 예: 같은 이름과 학번의 조합 체크 (실제로는 서버에서 해야 함)
    const duplicateCheck = validateDuplicate(name, studentNumber)
    if (!duplicateCheck.isValid) {
        return duplicateCheck
    }
    
    return { isValid: true }
}

// 중복 체크 (예시 - 실제로는 서버에서 처리)
const validateDuplicate = (name, studentNumber) => {
    // 실제 구현에서는 서버 API를 호출하여 중복 체크
    // 여기서는 예시로 로컬 체크만 구현
    
    return { isValid: true }
}

// 유효성 검사 결과를 위한 헬퍼 함수들
export const validationHelpers = {
    // 성공 결과 생성
    success: () => ({ isValid: true }),
    
    // 실패 결과 생성
    error: (message, field = null) => ({ isValid: false, message, field }),
    
    // 여러 검증 결과 합치기
    combine: (...validations) => {
        const failed = validations.find(v => !v.isValid)
        return failed || { isValid: true }
    }
}