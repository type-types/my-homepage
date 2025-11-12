# 민석 랩 홈페이지

개인 홈페이지 프로젝트입니다.

## 기능

- 프로필 소개 섹션
- 타임라인 형식의 연혁 표시
- 모달을 통한 상세 정보 보기
- 이미지 캐러셀 (다중 이미지 지원)
- 반응형 디자인
- 실시간 개발 서버 (HMR)

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

개발 서버가 실행되면 브라우저가 자동으로 열립니다. (기본 포트: 3000)

파일을 수정하면 자동으로 브라우저에 반영됩니다 (Hot Module Replacement).

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 4. 빌드 미리보기

```bash
npm run preview
```

## 프로젝트 구조

```
my-homepage/
├── index.html          # 메인 HTML 파일
├── src/
│   ├── main.js        # 메인 JavaScript 파일
│   ├── modal.js       # 모달 기능
│   └── styles.css     # 스타일시트
├── images/            # 이미지 파일들
├── package.json       # 프로젝트 설정
├── vite.config.js     # Vite 설정
└── README.md          # 이 파일
```

## 개발 팁

- HTML, CSS, JavaScript 파일을 수정하면 자동으로 브라우저에 반영됩니다.
- `src/modal.js`에서 타임라인 데이터를 수정할 수 있습니다.
- 이미지는 `images/` 폴더에 추가하고 `modal.js`의 `timelineData`에서 경로를 지정하세요.

## 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript
- Vite (개발 서버 및 빌드 도구)

