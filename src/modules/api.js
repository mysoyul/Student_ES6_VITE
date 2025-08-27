// API 서비스 모듈 - async/await와 구조분해할당 사용

const API_BASE_URL = 'http://localhost:8080'

// HTTP 요청을 위한 공통 함수 (async/await)
const request = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`
    
    // 기본 옵션 설정 (구조분해할당)
    const { method = 'GET', body, headers = {} } = options
    
    const requestOptions = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers
        }
    }
    
    // body가 있으면 추가
    if (body) {
        requestOptions.body = JSON.stringify(body)
    }
    
    try {
        console.log(`API 요청: ${method} ${url}`)
        
        const response = await fetch(url, requestOptions)
        
        // 응답 상태 확인
        if (!response.ok) {
            const errorData = await response.json()
            const errorMessage = getErrorMessage(response.status, errorData)
            throw new Error(errorMessage)
        }
        
        // DELETE 요청은 보통 응답 body가 없음
        if (method === 'DELETE') {
            return null
        }
        
        return await response.json()
        
    } catch (error) {
        console.error('API 요청 오류:', error)
        
        // 네트워크 오류인 경우
        if (error.name === 'TypeError') {
            throw new Error('네트워크 연결을 확인해주세요.')
        }
        
        throw error
    }
}

// 에러 메시지 생성 함수 (화살표 함수)
const getErrorMessage = (status, errorData) => {
    const serverMessage = errorData.message || '알 수 없는 오류가 발생했습니다.'
    
    // 상태 코드별 메시지
    if (status === 400) {
        return `잘못된 요청: ${serverMessage}`
    }
    if (status === 404) {
        return `찾을 수 없음: ${serverMessage}`
    }
    if (status === 409) {
        return `중복 오류: ${serverMessage}`
    }
    if (status === 500) {
        return `서버 오류: ${serverMessage}`
    }
    
    return `오류 (${status}): ${serverMessage}`
}

// API 서비스 객체
export const apiService = {
    // 학생 목록 조회 (async/await)
    getStudents: async () => {
        return await request('/api/students')
    },
    
    // 특정 학생 조회 (async/await)
    getStudent: async (studentId) => {
        if (!studentId) {
            throw new Error('학생 ID가 필요합니다.')
        }
        return await request(`/api/students/${studentId}`)
    },
    
    // 학생 생성 (async/await)
    createStudent: async (studentData) => {
        if (!studentData) {
            throw new Error('학생 데이터가 필요합니다.')
        }
        
        return await request('/api/students', {
            method: 'POST',
            body: studentData
        })
    },
    
    // 학생 수정 (async/await)
    updateStudent: async (studentId, studentData) => {
        if (!studentId) {
            throw new Error('학생 ID가 필요합니다.')
        }
        if (!studentData) {
            throw new Error('학생 데이터가 필요합니다.')
        }
        
        return await request(`/api/students/${studentId}`, {
            method: 'PUT',
            body: studentData
        })
    },
    
    // 학생 삭제 (async/await)
    deleteStudent: async (studentId) => {
        if (!studentId) {
            throw new Error('학생 ID가 필요합니다.')
        }
        
        return await request(`/api/students/${studentId}`, {
            method: 'DELETE'
        })
    }
}