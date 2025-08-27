# 학생 관리 시스템 - 초보자용 매우 간단 버전 Level 1단계

## 📁 프로젝트 폴더 구조

```
student-es6-vite/
├── index.html          (메인 HTML 파일)
├── package.json        (프로젝트 설정 파일)
├── vite.config.js      (Vite 설정 파일)
└── src/
    ├── main.js         (메인 JavaScript 파일 - 모든 기능이 여기에!)
    └── css/
        └── style.css   (스타일 파일)
```

## 🛠️ 설치 방법 (단계별)

### 1단계: 프로젝트 만들기
```bash
npm create vite@latest student-management-system --template vanilla
cd student-management-system
npm install
```

### 2단계: 폴더 만들기
```bash
mkdir src/css
```

### 3단계: 파일 만들기
- 위의 아티팩트에서 제공된 코드를 각 파일에 복사해주세요
- `index.html` 
- `package.json` 
- `vite.config.js` 
- `src/main.js` 
- `src/css/style.css` 

### 4단계: 실행하기
```bash
npm run dev
```

## 📚 초보자를 위한 코드 설명

### 🔍 주요 ECMAScript 기능들 (아주 간단하게!)

#### 1. import (불러오기)
```javascript
// CSS 파일을 불러와서 사용하기
import './css/style.css'
```
**설명**: 다른 파일에 있는 내용을 가져다 쓸 수 있어요!

#### 2. let과 const (변수 선언)
```javascript
const API_BASE_URL = 'http://localhost:8080'  // 절대 변하지 않는 값
let editingStudentId = null                   // 나중에 값이 바뀔 수 있는 변수
```
**설명**: 
- `const`: 한번 정하면 바뀌지 않는 값 (상수)
- `let`: 나중에 값을 바꿀 수 있는 변수

#### 3. 화살표 함수 (Arrow Function) - 사용 안함!
복잡해서 일반적인 `function` 방식만 사용했어요.

#### 4. 템플릿 리터럴 (Template Literals)
```javascript
// 기존 방식
"이름 = " + studentName + " 학생을 삭제하시겠습니까?"

// 새로운 방식 (더 쉬움!)
`이름 = ${studentName} 학생을 삭제하시겠습니까?`
```
**설명**: 백틱(`)을 사용하면 문자열 안에 변수를 쉽게 넣을 수 있어요!

## 🎯 코드가 하는 일들

### 📝 주요 함수들

1. **handleFormSubmit()**: 폼이 제출될 때 실행
2. **createStudent()**: 새 학생을 등록
3. **editStudent()**: 기존 학생 정보를 수정 모드로 변경
4. **deleteStudent()**: 학생을 삭제
5. **loadStudents()**: 서버에서 학생 목록을 가져옴
6. **checkStudentData()**: 입력한 데이터가 올바른지 검사

### 🔄 프로그램 흐름

1. **페이지 로드** → DOM 요소들 찾기 → 이벤트 설정 → 학생 목록 불러오기
2. **학생 등록**: 폼 입력 → 검증 → 서버 전송 → 목록 새로고침
3. **학생 수정**: 수정 버튼 클릭 → 데이터 로드 → 폼에 채우기 → 수정 모드
4. **학생 삭제**: 삭제 버튼 클릭 → 확인 → 서버에서 삭제 → 목록 새로고침

## ✨ 간단해진 부분들

### ❌ 제거된 복잡한 것들
- 클래스 (Class) 문법
- 구조분해할당 (Destructuring)
- 화살표 함수들
- async/await (Promise .then() 사용)
- 복잡한 모듈 분리

### ✅ 사용한 간단한 것들
- 기본적인 function 선언
- 간단한 변수 사용 (let, const)
- 기본적인 fetch API
- 템플릿 리터럴 (백틱 사용)
- ES6 모듈의 import (CSS만)

## 🎓 학습 포인트

### 쉬운 순서대로 공부해보세요!

1. **변수 사용법**: `let`과 `const`의 차이점
2. **함수 만들기**: `function`으로 기능 분리하기
3. **DOM 조작**: HTML 요소 찾고 수정하기
4. **이벤트 처리**: 버튼 클릭, 폼 제출 등
5. **fetch API**: 서버와 데이터 주고받기
6. **템플릿 리터럴**: 문자열에 변수 넣기
7. **모듈**: 다른 파일 불러오기

## 🚀 실행해보기

### 명령어들
```bash
npm run dev     # 개발 서버 시작 (http://localhost:3000)
npm run build   # 배포용 파일 만들기
npm run preview # 빌드된 파일 미리보기
```
