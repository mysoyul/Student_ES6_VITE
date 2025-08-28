# ECMAScript 중급 버전 - 학습 가이드

## 프로젝트 구조

```
student-es6-vite/
├── index.html
├── package.json  
├── vite.config.js
└── src/
    ├── main.js              # 메인 앱 로직
    ├── modules/
    │   ├── api.js           # API 통신 담당
    │   ├── validation.js    # 유효성 검사 담당
    │   └── ui.js            # UI 관리 담당
    ├── utils/
    │   └── helpers.js       # 유틸리티 함수들
    └── css/
        └── style.css        # 스타일시트
```

##  업그레이드된 ECMAScript 기능들 (Level3)

### 1. 모듈 시스템 (ES6 Modules)
```javascript
// api.js에서 내보내기
export const apiService = {
    getStudents: async () => { ... }
}

// main.js에서 가져오기 (구조분해할당)
import { apiService } from './modules/api.js'
import { validateStudent } from './modules/validation.js'
```

### 2. 구조분해할당 (Destructuring)
```javascript
// 객체 구조분해할당
const { name, studentNumber, detailRequest } = student
const { address, phoneNumber, email } = detailRequest || {}

// 배열 구조분해할당
const [first, second, ...rest] = students

// 함수 매개변수 구조분해할당
const createStudent = ({ name, studentNumber, detailRequest = {} }) => {
    // 구조분해할당으로 바로 사용 가능
}
```

### 3. 화살표 함수 (Arrow Functions)
```javascript
// 기본 화살표 함수
const showMessage = (message) => {
    console.log(message)
}

// 한줄 리턴 (중괄호 생략)
const getName = (student) => student.name

// 배열 메서드와 함께 사용
students.map(student => student.name)
students.filter(student => student.name.includes('김'))
```

### 4. async/await
```javascript
// Promise 체인 (기존 방식)
fetch('/api/students')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error))

// async/await (개선된 방식)
const loadStudents = async () => {
    try {
        const response = await fetch('/api/students')
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.error(error)
    }
}
```

##  주요 개선사항

### 1. 모듈화된 구조
- **api.js**: 모든 서버 통신 로직
- **validation.js**: 유효성 검사 로직
- **ui.js**: UI 관련 로직
- **helpers.js**: 공통 유틸리티 함수

### 2. 에러 처리 강화
```javascript
// 커스텀 에러 클래스
class ApiError extends Error {
    constructor(message, status, statusCode) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.statusCode = statusCode
    }
}
```

### 3. 고급 JavaScript 패턴
```javascript
// 메모이제이션
const memoize = (fn) => {
    const cache = new Map()
    return (...args) => {
        const key = JSON.stringify(args)
        if (cache.has(key)) return cache.get(key)
        const result = fn.apply(this, args)
        cache.set(key, result)
        return result
    }
}

// 디바운스
const debounce = (func, delay = 300) => {
    let timeoutId
    return (...args) => {
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => func.apply(this, args), delay)
    }
}
```

###  학습 포인트

1. **함수형 프로그래밍 개념**
```javascript
// map, filter, reduce 활용
const activeStudents = students
    .filter(student => student.isActive)
    .map(student => ({ ...student, displayName: `${student.name} (${student.studentNumber})` }))
    .sort((a, b) => a.name.localeCompare(b.name))
```

2. **Promise와 비동기 처리 이해**
```javascript
// Promise.all로 병렬 처리
const loadAllData = async () => {
    try {
        const [students, teachers, courses] = await Promise.all([
            apiService.getStudents(),
            apiService.getTeachers(),
            apiService.getCourses()
        ])
        return { students, teachers, courses }
    } catch (error) {
        throw new Error('데이터 로드 실패')
    }
}
```

3. **클로저와 고차함수 활용**
```javascript
// 설정 가능한 유효성 검사 함수
const createValidator = (rules) => {
    return (data) => {
        for (const [field, rule] of Object.entries(rules)) {
            const result = rule(data[field])
            if (!result.isValid) return result
        }
        return { isValid: true }
    }
}
```

### 코드 패턴 분석

#### 1. 구조분해할당 활용 패턴
```javascript
// 함수 매개변수에서 활용
const updateStudent = async (studentId, { name, studentNumber, detailRequest = {} }) => {
    const { address, phoneNumber, email, dateOfBirth } = detailRequest
    // 바로 사용 가능
}

// 반환값에서 활용
const { isValid, message, field } = validateStudent(studentData)
```

#### 2. 화살표 함수 활용 패턴
```javascript
// 배열 메서드와 조합
const studentNames = students.map(({ name }) => name)
const hasErrors = validations.some(({ isValid }) => !isValid)
const totalAge = students.reduce((sum, { age }) => sum + age, 0)

// 이벤트 핸들러
button.addEventListener('click', (event) => {
    event.preventDefault()
    handleClick()
})
```

#### 3. async/await 패턴
```javascript
// 에러 처리와 함께
const safeApiCall = async (apiFunction, ...args) => {
    try {
        const result = await apiFunction(...args)
        return { success: true, data: result }
    } catch (error) {
        console.error('API 호출 실패:', error)
        return { success: false, error: error.message }
    }
}
```

###  디버깅 팁

#### 1. 개발자 도구 활용
```javascript
// 조건부 브레이크포인트
const debugLog = (condition, message, data) => {
    if (condition) {
        console.group(message)
        console.table(data)
        console.trace()
        console.groupEnd()
    }
}
```

#### 2. 성능 모니터링
```javascript
// 실행 시간 측정
const measurePerformance = async (fn, label) => {
    console.time(label)
    const result = await fn()
    console.timeEnd(label)
    return result
}
```
