// 유틸리티 헬퍼 함수들 - 구조분해할당과 화살표 함수 사용

// 날짜 관련 유틸리티 (구조분해할당과 기본값)
export const dateUtils = {
    // 날짜 포맷팅 (화살표 함수)
    formatDate: (dateString, options = {}) => {
        const { locale = 'ko-KR', format = 'short' } = options
        
        if (!dateString) return '-'
        
        try {
            const date = new Date(dateString)
            
            if (isNaN(date.getTime())) {
                return dateString
            }
            
            // 포맷 옵션 설정 (구조분해할당)
            const formatOptions = {
                short: { year: 'numeric', month: '2-digit', day: '2-digit' },
                long: { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    weekday: 'long' 
                },
                time: { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: false 
                }
            }
            
            return date.toLocaleDateString(locale, formatOptions[format])
        } catch (error) {
            console.error('날짜 포맷팅 오류:', error)
            return dateString
        }
    },
    
    // 상대 시간 계산 (화살표 함수)
    getRelativeTime: (dateString) => {
        if (!dateString) return '-'
        
        try {
            const date = new Date(dateString)
            const now = new Date()
            const diffMs = now - date
            const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
            
            if (diffDays === 0) return '오늘'
            if (diffDays === 1) return '어제'
            if (diffDays < 7) return `${diffDays}일 전`
            if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 전`
            if (diffDays < 365) return `${Math.floor(diffDays / 30)}개월 전`
            
            return `${Math.floor(diffDays / 365)}년 전`
        } catch (error) {
            console.error('상대 시간 계산 오류:', error)
            return dateString
        }
    },
    
    // 나이 계산 (화살표 함수)
    calculateAge: (birthDate) => {
        if (!birthDate) return null
        
        try {
            const birth = new Date(birthDate)
            const today = new Date()
            let age = today.getFullYear() - birth.getFullYear()
            const monthDiff = today.getMonth() - birth.getMonth()
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
                age--
            }
            
            return age
        } catch (error) {
            console.error('나이 계산 오류:', error)
            return null
        }
    }
}

// 단순 포맷 날짜 함수 (하위 호환성을 위해)
export const formatDate = dateUtils.formatDate

// 문자열 유틸리티 (구조분해할당과 화살표 함수)
export const stringUtils = {
    // 안전한 trim (화살표 함수)
    safeTrim: (str) => str?.toString().trim() || '',
    
    // 빈 문자열 체크 (화살표 함수)
    isEmpty: (str) => !str || str.toString().trim().length === 0,
    
    // 문자열 자르기 (구조분해할당)
    truncate: (str, maxLength = 50, suffix = '...') => {
        if (!str || str.length <= maxLength) return str || ''
        return str.substring(0, maxLength - suffix.length) + suffix
    },
    
    // 첫 글자 대문자 (화살표 함수)
    capitalize: (str) => {
        if (!str) return ''
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
    },
    
    // 단어 첫 글자들 대문자 (화살표 함수)
    titleCase: (str) => {
        if (!str) return ''
        return str.split(' ')
                 .map(word => stringUtils.capitalize(word))
                 .join(' ')
    },
    
    // 문자열에서 숫자만 추출 (화살표 함수)
    extractNumbers: (str) => {
        if (!str) return ''
        return str.replace(/[^0-9]/g, '')
    },
    
    // 전화번호 포맷팅 (구조분해할당)
    formatPhoneNumber: (phoneNumber) => {
        const cleaned = stringUtils.extractNumbers(phoneNumber)
        
        // 길이에 따른 포맷팅
        if (cleaned.length === 11) {
            const [, area, middle, last] = cleaned.match(/^(\d{3})(\d{4})(\d{4})$/) || []
            return area && middle && last ? `${area}-${middle}-${last}` : phoneNumber
        }
        
        if (cleaned.length === 10) {
            const [, area, middle, last] = cleaned.match(/^(\d{2,3})(\d{3,4})(\d{4})$/) || []
            return area && middle && last ? `${area}-${middle}-${last}` : phoneNumber
        }
        
        return phoneNumber
    }
}

// 배열 유틸리티 (화살표 함수와 구조분해할당)
export const arrayUtils = {
    // 빈 배열 체크 (화살표 함수)
    isEmpty: (arr) => !Array.isArray(arr) || arr.length === 0,
    
    // 중복 제거 (Set 사용)
    unique: (arr) => [...new Set(arr)],
    
    // 배열을 청크로 나누기 (화살표 함수)
    chunk: (arr, size) => {
        if (!Array.isArray(arr) || size <= 0) return []
        
        return Array.from({ length: Math.ceil(arr.length / size) }, (_, index) =>
            arr.slice(index * size, (index + 1) * size)
        )
    },
    
    // 객체 배열 정렬 (구조분해할당)
    sortBy: (arr, key, options = {}) => {
        const { ascending = true, type = 'auto' } = options
        
        return [...arr].sort((a, b) => {
            let aVal = a[key]
            let bVal = b[key]
            
            // 타입별 비교 로직
            if (type === 'string') {
                aVal = String(aVal).toLowerCase()
                bVal = String(bVal).toLowerCase()
            } else if (type === 'number') {
                aVal = Number(aVal) || 0
                bVal = Number(bVal) || 0
            } else if (type === 'date') {
                aVal = new Date(aVal)
                bVal = new Date(bVal)
            }
            
            if (aVal === bVal) return 0
            
            const comparison = aVal > bVal ? 1 : -1
            return ascending ? comparison : -comparison
        })
    },
    
    // 조건에 맞는 요소들 그룹핑 (화살표 함수)
    groupBy: (arr, keyFn) => {
        if (!Array.isArray(arr)) return {}
        
        return arr.reduce((groups, item) => {
            const key = typeof keyFn === 'function' ? keyFn(item) : item[keyFn]
            const group = groups[key] || []
            
            return {
                ...groups,
                [key]: [...group, item]
            }
        }, {})
    },
    
    // 배열에서 특정 조건 검색 (화살표 함수)
    search: (arr, searchTerm, searchFields = []) => {
        if (!Array.isArray(arr) || !searchTerm) return arr
        
        const term = searchTerm.toLowerCase()
        
        return arr.filter(item => {
            // 검색 필드가 지정된 경우
            if (searchFields.length > 0) {
                return searchFields.some(field => {
                    const value = String(item[field] || '').toLowerCase()
                    return value.includes(term)
                })
            }
            
            // 모든 필드에서 검색
            return Object.values(item).some(value => {
                return String(value || '').toLowerCase().includes(term)
            })
        })
    }
}

// DOM 유틸리티 (화살표 함수)
export const domUtils = {
    // 요소 존재 확인 (화살표 함수)
    exists: (selector) => Boolean(document.querySelector(selector)),
    
    // 모든 요소 선택 (화살표 함수)
    selectAll: (selector) => [...document.querySelectorAll(selector)],
    
    // 클래스 토글 (화살표 함수)
    toggleClass: (element, className, force) => {
        if (!element) return false
        return element.classList.toggle(className, force)
    },
    
    // 데이터 속성 관리 (구조분해할당)
    data: {
        get: (element, key) => element?.dataset[key],
        set: (element, key, value) => {
            if (element) element.dataset[key] = value
        },
        remove: (element, key) => {
            if (element) delete element.dataset[key]
        }
    },
    
    // 스크롤 유틸리티 (구조분해할당)
    scroll: {
        toTop: (options = {}) => {
            const { behavior = 'smooth', top = 0 } = options
            window.scrollTo({ top, behavior })
        },
        
        toElement: (element, options = {}) => {
            if (!element) return
            const { behavior = 'smooth', block = 'start' } = options
            element.scrollIntoView({ behavior, block })
        },
        
        getPosition: () => ({
            x: window.pageXOffset || document.documentElement.scrollLeft,
            y: window.pageYOffset || document.documentElement.scrollTop
        })
    }
}

// 로컬 스토리지 유틸리티 (에러 처리 포함)
export const storageUtils = {
    // 데이터 저장 (화살표 함수)
    set: (key, value) => {
        try {
            const serialized = JSON.stringify(value)
            localStorage.setItem(key, serialized)
            return true
        } catch (error) {
            console.warn('로컬 스토리지 저장 실패:', error)
            return false
        }
    },
    
    // 데이터 가져오기 (구조분해할당)
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key)
            return item ? JSON.parse(item) : defaultValue
        } catch (error) {
            console.warn('로컬 스토리지 읽기 실패:', error)
            return defaultValue
        }
    },
    
    // 데이터 제거 (화살표 함수)
    remove: (key) => {
        try {
            localStorage.removeItem(key)
            return true
        } catch (error) {
            console.warn('로컬 스토리지 삭제 실패:', error)
            return false
        }
    },
    
    // 전체 초기화 (화살표 함수)
    clear: () => {
        try {
            localStorage.clear()
            return true
        } catch (error) {
            console.warn('로컬 스토리지 초기화 실패:', error)
            return false
        }
    },
    
    // 크기 확인 (화살표 함수)
    getSize: () => {
        try {
            let total = 0
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    total += localStorage[key].length + key.length
                }
            }
            return total
        } catch (error) {
            console.warn('로컬 스토리지 크기 확인 실패:', error)
            return 0
        }
    }
}

// 함수형 프로그래밍 유틸리티 (화살표 함수)
export const funcUtils = {
    // 디바운스 (클로저 사용)
    debounce: (func, delay = 300) => {
        let timeoutId
        return (...args) => {
            clearTimeout(timeoutId)
            timeoutId = setTimeout(() => func.apply(this, args), delay)
        }
    },
    
    // 쓰로틀 (클로저 사용)
    throttle: (func, delay = 300) => {
        let isThrottled = false
        return (...args) => {
            if (isThrottled) return
            
            func.apply(this, args)
            isThrottled = true
            
            setTimeout(() => {
                isThrottled = false
            }, delay)
        }
    },
    
    // 함수 합성 (화살표 함수)
    compose: (...functions) => (value) => 
        functions.reduceRight((acc, fn) => fn(acc), value),
    
    // 파이프 (화살표 함수)
    pipe: (...functions) => (value) => 
        functions.reduce((acc, fn) => fn(acc), value)
}

// 기타 유틸리티 (화살표 함수)
export const miscUtils = {
    // 랜덤 ID 생성 (구조분해할당)
    generateId: (options = {}) => {
        const { prefix = 'id', length = 8 } = options
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        const randomStr = Array.from(
            { length }, 
            () => chars.charAt(Math.floor(Math.random() * chars.length))
        ).join('')
        
        return `${prefix}_${Date.now()}_${randomStr}`
    },
    
    // 깊은 복사 (재귀 함수)
    deepClone: (obj) => {
        if (obj === null || typeof obj !== 'object') return obj
        if (obj instanceof Date) return new Date(obj.getTime())
        if (obj instanceof Array) return obj.map(miscUtils.deepClone)
        if (obj instanceof Object) {
            const clonedObj = {}
            for (const [key, value] of Object.entries(obj)) {
                clonedObj[key] = miscUtils.deepClone(value)
            }
            return clonedObj
        }
        return obj
    },
    
    // 객체 비교 (화살표 함수)
    isEqual: (obj1, obj2) => {
        if (obj1 === obj2) return true
        if (!obj1 || !obj2) return false
        if (typeof obj1 !== typeof obj2) return false
        
        if (typeof obj1 !== 'object') return obj1 === obj2
        
        const keys1 = Object.keys(obj1)
        const keys2 = Object.keys(obj2)
        
        if (keys1.length !== keys2.length) return false
        
        return keys1.every(key => miscUtils.isEqual(obj1[key], obj2[key]))
    }
}

// URL 관련 유틸리티 (구조분해할당)
export const urlUtils = {
    // 쿼리 파라미터 생성 (화살표 함수)
    buildQuery: (params) => {
        if (!params || typeof params !== 'object') return ''
        
        const searchParams = new URLSearchParams()
        
        Object.entries(params).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                searchParams.append(key, String(value))
            }
        })
        
        const queryString = searchParams.toString()
        return queryString ? `?${queryString}` : ''
    },
    
    // URL 유효성 검사 (화살표 함수)
    isValidUrl: (url) => {
        try {
            new URL(url)
            return true
        } catch {
            return false
        }
    }
}

// 성능 측정 유틸리티 (구조분해할당)
export const perfUtils = {
    // 실행 시간 측정 (화살표 함수)
    measure: async (fn, label = 'Function') => {
        const start = performance.now()
        const result = await fn()
        const end = performance.now()
        
        console.log(`${label} 실행 시간: ${(end - start).toFixed(2)}ms`)
        return result
    },
    
    // 메모이제이션 (클로저 사용)
    memoize: (fn) => {
        const cache = new Map()
        
        return (...args) => {
            const key = JSON.stringify(args)
            
            if (cache.has(key)) {
                return cache.get(key)
            }
            
            const result = fn.apply(this, args)
            cache.set(key, result)
            return result
        }
    }
}