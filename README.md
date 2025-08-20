# MBTI 기반 조직업무성향 검사

경기도의회 직원들의 업무 성향을 MBTI 16가지 성격유형으로 분석하는 웹 애플리케이션입니다.

## 🎯 주요 기능

- **MBTI 기반 20문항 검사**: 4가지 차원(E/I, S/N, T/F, J/P)을 측정
- **16가지 성격유형 분석**: 각 유형별 상세한 특성과 업무 스타일 제공
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 환경 지원
- **결과 저장 기능**: 
  - 결과 인쇄
  - 클립보드 복사
  - GitHub Issues 저장

## 🚀 시작하기

### 온라인으로 사용하기
GitHub Pages를 통해 바로 사용할 수 있습니다:
```
https://[your-username].github.io/brain-type-assessment/
```

### 로컬에서 실행하기
1. 저장소 클론
```bash
git clone https://github.com/[your-username]/brain-type-assessment.git
cd brain-type-assessment
```

2. 웹 서버 실행 (Python 예시)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

3. 브라우저에서 열기
```
http://localhost:8000
```

## 📊 MBTI 16가지 유형

### 분석가형
- **INTJ** (전략가형): 독립적인 전략 설계자
- **INTP** (논리학자형): 창의적인 문제 해결사
- **ENTJ** (지휘관형): 카리스마 있는 리더
- **ENTP** (토론자형): 혁신적인 아이디어 뱅크

### 외교관형
- **INFJ** (옹호자형): 통찰력 있는 조언자
- **INFP** (중재자형): 이상적인 가치 추구자
- **ENFJ** (주인공형): 카리스마 있는 멘토
- **ENFP** (활동가형): 열정적인 동기부여자

### 관리자형
- **ISTJ** (관리자형): 신뢰할 수 있는 실행자
- **ISFJ** (수호자형): 헌신적인 지원자
- **ESTJ** (경영자형): 효율적인 조직 관리자
- **ESFJ** (집정관형): 친근한 협력자

### 탐험가형
- **ISTP** (장인형): 실용적인 문제 해결사
- **ISFP** (모험가형): 유연한 조화 추구자
- **ESTP** (사업가형): 행동 중심의 실행자
- **ESFP** (연예인형): 열정적인 분위기 메이커

## 🛠 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **차트**: Chart.js
- **아이콘**: Font Awesome
- **폰트**: Noto Sans KR

## 📁 파일 구조

```
brain-type-assessment/
├── index.html          # 메인 HTML 파일
├── css/
│   └── style.css      # 스타일시트
├── js/
│   ├── app.js         # 메인 애플리케이션 로직
│   └── questions.js   # MBTI 질문 및 유형 정의
├── images/            # 이미지 파일
└── README.md          # 프로젝트 설명서
```

## ✨ 주요 특징

1. **무작위 문항 순서**: 매 검사마다 문항과 선택지 순서가 무작위로 변경
2. **자동 진행**: 답변 선택 시 자동으로 다음 문항으로 이동
3. **진행률 표시**: 실시간 검사 진행 상황 표시
4. **키보드 단축키**: 화살표 키와 숫자 키로 빠른 답변 가능
5. **GitHub 연동**: 검사 결과를 GitHub Issues에 저장 가능

## 📝 라이선스

이 프로젝트는 경기도의회를 위해 제작되었습니다.

## 🤝 기여하기

버그 리포트, 기능 제안, 풀 리퀘스트를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트 관련 문의사항은 Issues 탭을 이용해주세요.

---

© 2025 경기도의회. Myers-Briggs Type Indicator (MBTI) 이론을 기반으로 제작되었습니다.