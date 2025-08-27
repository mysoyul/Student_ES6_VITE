# ECMAScript 초/중급 버전 - 학습 가이드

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

## 핵심 ECMAScript 기능 (초/중급용)

### 1. 모듈 시스템 (ES6 Modules)
```javascript
// api.js에서 내보내기
export const apiService = {
    getStudents: async () => { ... }
}

// main.js에서 가져오기
import { apiService } from './modules/api.js'
import { validateStudent } from './modules/validation.js'
```

### 2. 구조분해할당 (Destructuring) - 기본편
```javascript
// 객체에서 값 추출
const { name, studentNumber } = student

// 기본값과 함께 사용
const { name = '', studentNumber = '', detail = {} } = student
const { address = '', phoneNumber = '' } = detail

// 함수에서 활용
const getFormData = () => {
    const name = formData.get('name') || ''
    const studentNumber = formData.get('studentNumber') || ''
    
    return { name: name.trim(), studentNumber: studentNumber.trim() }
}
```

### 3. 화살표 함수 (Arrow Functions) - 기본편
```javascript
// 기존 함수
function showMessage(message) {
    console.log(message)
}

// 화살표 함수
const showMessage = (message) => {
    console.log(message)
}

// 한 줄 함수
const getName = (student) => student.name
```

### 4. async/await - 기본편
```javascript
// 기존 방식 (Promise)
fetch('/api/students')
    .then(response => response.json())
    .then(data => console.log(data))

// async/await 방식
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

### 5. 템플릿 리터럴 (Template Literals)
```javascript
// 기존 방식
const message = "이름 = " + studentName + " 학생을 삭제하시겠습니까?"

// 템플릿 리터럴
const message = `이름 = ${studentName} 학생을 삭제하시겠습니까?`

// HTML 생성에 활용
const html = `
    <tr>
        <td>${name}</td>
        <td>${studentNumber}</td>
    </tr>
`
```

### 6. const와 let 사용
```javascript
// 변하지 않는 값 (상수)
const API_BASE_URL = 'http://localhost:8080'

// 나중에 값이 바뀔 수 있는 변수
let editingStudentId = null
let messageTimer = null
```

## 주요 개선사항

### 1. 깔끔한 모듈 분리
- **api.js**: 서버와의 모든 통신
- **validation.js**: 입력값 검증 로직
- **ui.js**: 화면 관련 기능
- **helpers.js**: 재사용 가능한 도우미 함수

### 2. 간단한 에러 처리
```javascript
try {
    const result = await apiService.createStudent(studentData)
    uiService.showSuccess('등록 성공!')
} catch (error) {
    console.error('등록 오류:', error)
    uiService.showError(error.message)
} finally {
    // 항상 실행되는 코드
    uiService.setButtonLoading(button, false)
}
```

### 3. 구조분해할당 활용
```javascript
// 폼 데이터 처리
const fillFormWithStudentData = (student) => {
    const { name = '', studentNumber = '', detail = {} } = student
    const { address = '', phoneNumber = '', email = '' } = detail
    
    // 값 설정
    elements.form.elements.name.value = name
    elements.form.elements.studentNumber.value = studentNumber
}
```

## 학습 순서 추천

### 1단계: 모듈 시스템 이해
- import/export 문법 익히기
- 각 모듈의 역할 파악하기
- 모듈 간 의존 관계 이해하기

### 2단계: 구조분해할당 연습
```javascript
// 간단한 예제부터 시작
const student = { name: '홍길동', age: 20 }
const { name, age } = student

// 기본값과 함께
const { name = '이름없음', address = '주소없음' } = student
```

### 3단계: 화살표 함수 적용
```javascript
// 기존 함수를 화살표 함수로 변경해보기
function add(a, b) {
    return a + b
}

const add = (a, b) => a + b
```

### 4단계: async/await 이해
```javascript
// Promise 체인을 async/await로 변경해보기
const loadData = async () => {
    const students = await apiService.getStudents()
    renderStudentTable(students)
}
```

## 실습 아이디어

### 초급 실습
1. **메시지 개선**: 성공/실패 메시지에 아이콘 추가
2. **필드 추가**: 새로운 입력 필드 추가하기
3. **스타일 변경**: 버튼 색상이나 테이블 스타일 수정

### 중급 실습
1. **검색 기능**: 학생 이름으로 검색하는 기능 추가
2. **정렬 기능**: 테이블 헤더 클릭으로 정렬
3. **필터링**: 특정 조건으로 학생 목록 필터링

### 고급 실습
1. **데이터 저장**: localStorage에 임시 데이터 저장
2. **실시간 검증**: 입력하면서 바로 검증하기
3. **배치 작업**: 여러 학생 한번에 삭제/수정

## 주의사항

### 하지 말아야 할 것
- 너무 복잡한 최적화 기법 사용
- 과도한 추상화
- 이해하지 못한 패턴 무작정 적용

### 해야 할 것
- 각 기능을 하나씩 차근차근 이해
- 콘솔에서 결과 확인하는 습관
- 에러 메시지 읽고 해결하려고 노력
- 작은 변경사항부터 시도

## 다음 단계

이 버전을 충분히 이해했다면:
1. **TypeScript** 기초 학습
2. **React** 또는 **Vue.js** 입문
3. **Node.js**로 백엔드 개발
4. **데이터베이스** 연동

## 참고 자료

- MDN Web Docs (한국어)
- JavaScript.info
- 모던 자바스크립트 튜토리얼
- ES6 기능별 예제 모음

초/중급 수준에서는 완벽함보다는 꾸준한 연습이 중요합니다. 코드를 따라 치면서 각 기능이 어떻게 동작하는지 이해하는데 집중하세요.