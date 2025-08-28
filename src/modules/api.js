// API 서비스 모듈 - async/await와 구조분해할당 사용

const API_BASE_URL = 'http://localhost:8080'

// API 에러 처리 클래스
class ApiError extends Error {
    constructor(message, status, statusCode) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.statusCode = statusCode
    }
}

// HTTP 요청을 위한 공통 함수 (async/await)
const request = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`
    
    // 기본 옵션과 사용자 옵션 합치기 (구조분해할당)
    const { method = 'GET', headers = {}, body, ...restOptions } = options
    
    const requestOptions = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers
        },
        ...restOptions
    }
    
    // body가 있으면 추가
    if (body) {
        requestOptions.body = typeof body === 'string' ? body : JSON.stringify(body)
    }
    
    try {
        console.log(`API 요청: ${method} ${url}`)
        
        const response = await fetch(url, requestOptions)
        
        // 응답 상태 확인
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            const errorMessage = getErrorMessage(response.status, errorData)
            throw new ApiError(errorMessage, response.status, errorData.statusCode)
        }
        
        // DELETE 요청이나 204 상태코드는 body가 없을 수 있음
        if (response.status === 204 || method === 'DELETE') {
            return null
        }
        
        return await response.json()
        
    } catch (error) {
        console.error('API 요청 오류:', error)
        
        // 네트워크 오류인 경우
        if (error instanceof TypeError) {
            throw new ApiError('네트워크 연결을 확인해주세요.', 0)
        }
        
        // ApiError면 그대로 전달, 아니면 일반 오류로 감싸기
        throw error instanceof ApiError ? error : new ApiError(error.message)
    }
}

// 에러 메시지 생성 함수 (화살표 함수)
const getErrorMessage = (status, errorData) => {
    const { message: serverMessage } = errorData
    const baseMessage = serverMessage || '알 수 없는 오류가 발생했습니다.'
    
    // status별 메시지 매핑 (구조분해할당)
    const statusMessages = {
        400: '잘못된 요청입니다.',
        401: '인증이 필요합니다.',
        403: '권한이 없습니다.',
        404: '요청한 데이터를 찾을 수 없습니다.',
        409: '중복되는 데이터가 있습니다.',
        422: '입력 데이터를 확인해주세요.',
        500: '서버에서 오류가 발생했습니다.',
        502: '서버가 응답하지 않습니다.',
        503: '서비스를 일시적으로 사용할 수 없습니다.'
    }
    
    const defaultMessage = statusMessages[status]
    return defaultMessage ? `${defaultMessage} ${baseMessage}` : baseMessage
}

// API 서비스 객체 - 모든 API 호출을 담당
export const apiService = {
    // 학생 목록 조회 (async/await)
    getStudents: async () => {
        return await request('/api/students')
    },
    
    // 특정 학생 조회 (async/await)
    getStudent: async (studentId) => {
        if (!studentId) {
            throw new ApiError('학생 ID가 필요합니다.')
        }
        return await request(`/api/students/${studentId}`)
    },
    
    // 학생 생성 (async/await)
    createStudent: async (studentData) => {
        // 입력 데이터 검증
        if (!studentData) {
            throw new ApiError('학생 데이터가 필요합니다.')
        }
        
        return await request('/api/students', {
            method: 'POST',
            body: studentData
        })
    },
    
    // 학생 수정 (async/await)
    updateStudent: async (studentId, studentData) => {
        if (!studentId) {
            throw new ApiError('학생 ID가 필요합니다.')
        }
        if (!studentData) {
            throw new ApiError('학생 데이터가 필요합니다.')
        }
        
        return await request(`/api/students/${studentId}`, {
            method: 'PUT',
            body: studentData
        })
    },
    
    // 학생 삭제 (async/await)
    deleteStudent: async (studentId) => {
        if (!studentId) {
            throw new ApiError('학생 ID가 필요합니다.')
        }
        
        return await request(`/api/students/${studentId}`, {
            method: 'DELETE'
        })
    },
    
    // 여러 학생 한번에 처리 (고급 기능)
    batchOperation: async (operation, studentIds) => {
        const { type, data } = operation
        
        if (!Array.isArray(studentIds) || studentIds.length === 0) {
            throw new ApiError('처리할 학생 ID 목록이 필요합니다.')
        }
        
        // Promise.all을 사용한 병렬 처리 (고급)
        try {
            const promises = studentIds.map(id => {
                switch (type) {
                    case 'delete':
                        return apiService.deleteStudent(id)
                    case 'update':
                        return apiService.updateStudent(id, data)
                    default:
                        throw new ApiError(`지원하지 않는 작업입니다: ${type}`)
                }
            })
            
            return await Promise.all(promises)
        } catch (error) {
            throw new ApiError(`일괄 처리 중 오류가 발생했습니다: ${error.message}`)
        }
    }
}