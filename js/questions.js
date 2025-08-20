// MBTI 기반 조직업무성향 검사 문항
// 각 문항은 E/I, S/N, T/F, J/P 차원을 측정

const questions = [
    // E/I (외향/내향) 측정 문항 5개
    {
        id: 1,
        dimension: "EI",
        text: "새로운 프로젝트 팀이 구성되었을 때 나는...",
        options: [
            { text: "먼저 다가가 팀원들과 적극적으로 인사하고 대화를 시작한다", type: "E", score: 3 },
            { text: "다른 팀원들이 먼저 다가올 때까지 기다리며 천천히 관계를 형성한다", type: "I", score: 3 }
        ]
    },
    {
        id: 2,
        dimension: "EI",
        text: "업무 아이디어를 발전시킬 때 선호하는 방식은...",
        options: [
            { text: "동료들과 브레인스토밍하며 즉흥적으로 아이디어를 발전시킨다", type: "E", score: 3 },
            { text: "혼자서 충분히 생각하고 정리한 후 완성된 아이디어를 공유한다", type: "I", score: 3 }
        ]
    },
    {
        id: 3,
        dimension: "EI",
        text: "회의에서 나는 주로...",
        options: [
            { text: "생각나는 대로 바로 의견을 제시하고 토론에 적극 참여한다", type: "E", score: 3 },
            { text: "충분히 듣고 생각을 정리한 후 필요할 때 의견을 제시한다", type: "I", score: 3 }
        ]
    },
    {
        id: 4,
        dimension: "EI",
        text: "업무 중 에너지를 충전하는 방법은...",
        options: [
            { text: "동료들과 커피를 마시며 대화하고 교류한다", type: "E", score: 3 },
            { text: "조용한 공간에서 혼자만의 시간을 갖는다", type: "I", score: 3 }
        ]
    },
    {
        id: 5,
        dimension: "EI",
        text: "업무 환경으로 선호하는 것은...",
        options: [
            { text: "활기차고 소통이 활발한 개방형 사무실", type: "E", score: 3 },
            { text: "집중할 수 있는 조용하고 독립적인 공간", type: "I", score: 3 }
        ]
    },

    // S/N (감각/직관) 측정 문항 5개
    {
        id: 6,
        dimension: "SN",
        text: "새로운 업무를 맡았을 때 먼저 관심을 갖는 것은...",
        options: [
            { text: "구체적인 업무 절차와 실제 적용 사례", type: "S", score: 3 },
            { text: "전체적인 목적과 장기적인 영향력", type: "N", score: 3 }
        ]
    },
    {
        id: 7,
        dimension: "SN",
        text: "보고서를 작성할 때 중점을 두는 것은...",
        options: [
            { text: "구체적인 사실, 수치, 실제 데이터", type: "S", score: 3 },
            { text: "전체적인 맥락, 패턴, 미래 가능성", type: "N", score: 3 }
        ]
    },
    {
        id: 8,
        dimension: "SN",
        text: "문제 해결 시 선호하는 접근법은...",
        options: [
            { text: "과거의 검증된 방법과 실제 경험을 활용한다", type: "S", score: 3 },
            { text: "새로운 아이디어와 혁신적인 방법을 시도한다", type: "N", score: 3 }
        ]
    },
    {
        id: 9,
        dimension: "SN",
        text: "업무 설명을 들을 때 선호하는 방식은...",
        options: [
            { text: "단계별 구체적인 예시와 실습", type: "S", score: 3 },
            { text: "전체적인 개념과 원리 이해", type: "N", score: 3 }
        ]
    },
    {
        id: 10,
        dimension: "SN",
        text: "프로젝트 기획 시 먼저 고려하는 것은...",
        options: [
            { text: "현실적인 자원과 실행 가능성", type: "S", score: 3 },
            { text: "혁신적인 아이디어와 미래 비전", type: "N", score: 3 }
        ]
    },

    // T/F (사고/감정) 측정 문항 5개
    {
        id: 11,
        dimension: "TF",
        text: "팀원의 실수로 문제가 발생했을 때...",
        options: [
            { text: "문제의 원인을 객관적으로 분석하고 재발 방지책을 마련한다", type: "T", score: 3 },
            { text: "팀원의 입장을 이해하고 격려하며 함께 해결책을 찾는다", type: "F", score: 3 }
        ]
    },
    {
        id: 12,
        dimension: "TF",
        text: "의사결정을 할 때 우선적으로 고려하는 것은...",
        options: [
            { text: "논리적 타당성과 객관적인 효율성", type: "T", score: 3 },
            { text: "구성원들의 감정과 팀 화합", type: "F", score: 3 }
        ]
    },
    {
        id: 13,
        dimension: "TF",
        text: "피드백을 제공할 때 나는...",
        options: [
            { text: "직접적이고 솔직하게 개선점을 지적한다", type: "T", score: 3 },
            { text: "상대방의 감정을 배려하며 부드럽게 전달한다", type: "F", score: 3 }
        ]
    },
    {
        id: 14,
        dimension: "TF",
        text: "팀 내 갈등 상황에서 나는...",
        options: [
            { text: "공정하고 객관적인 기준으로 판단하여 해결한다", type: "T", score: 3 },
            { text: "각자의 입장을 이해하고 관계 회복에 중점을 둔다", type: "F", score: 3 }
        ]
    },
    {
        id: 15,
        dimension: "TF",
        text: "업무 성과를 평가할 때 중요하게 생각하는 것은...",
        options: [
            { text: "측정 가능한 목표 달성도와 효율성", type: "T", score: 3 },
            { text: "팀원들의 성장과 만족도", type: "F", score: 3 }
        ]
    },

    // J/P (판단/인식) 측정 문항 5개
    {
        id: 16,
        dimension: "JP",
        text: "프로젝트를 진행할 때 선호하는 방식은...",
        options: [
            { text: "명확한 계획과 일정에 따라 체계적으로 진행한다", type: "J", score: 3 },
            { text: "상황에 따라 유연하게 조정하며 진행한다", type: "P", score: 3 }
        ]
    },
    {
        id: 17,
        dimension: "JP",
        text: "마감일이 다가올 때 나는...",
        options: [
            { text: "미리 계획하여 여유 있게 완료한다", type: "J", score: 3 },
            { text: "마감 직전에 집중력을 발휘하여 완료한다", type: "P", score: 3 }
        ]
    },
    {
        id: 18,
        dimension: "JP",
        text: "업무 방식으로 선호하는 것은...",
        options: [
            { text: "정해진 프로세스와 규칙을 따르는 것", type: "J", score: 3 },
            { text: "상황에 맞게 즉흥적으로 대응하는 것", type: "P", score: 3 }
        ]
    },
    {
        id: 19,
        dimension: "JP",
        text: "회의 일정이 갑자기 변경되었을 때...",
        options: [
            { text: "계획이 틀어져 불편함을 느낀다", type: "J", score: 3 },
            { text: "새로운 기회로 받아들이고 유연하게 대처한다", type: "P", score: 3 }
        ]
    },
    {
        id: 20,
        dimension: "JP",
        text: "업무 공간을 정리하는 스타일은...",
        options: [
            { text: "항상 정리정돈하여 체계적으로 유지한다", type: "J", score: 3 },
            { text: "필요한 것들을 자유롭게 배치하고 유연하게 활용한다", type: "P", score: 3 }
        ]
    }
];

// MBTI 유형별 특성 정의
const mbtiTypes = {
    "INTJ": {
        name: "전략가형",
        title: "독립적인 전략 설계자",
        keywords: ["전략적", "독립적", "분석적", "혁신적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>장기적 비전과 전략적 사고력</li>
                <li>독립적이고 자기주도적인 업무 스타일</li>
                <li>복잡한 시스템과 패턴 분석 능력</li>
                <li>효율성과 개선을 추구하는 완벽주의</li>
                <li>논리적이고 체계적인 문제 해결</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>전략 기획 및 장기 계획 수립</li>
                <li>복잡한 문제의 혁신적 해결책 제시</li>
                <li>독립적인 프로젝트 수행 능력</li>
                <li>비효율적인 프로세스 개선</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>자율성이 보장되는 환경</li>
                <li>지적 도전이 있는 복잡한 과제</li>
                <li>명확한 목표와 성과 중심 평가</li>
                <li>혁신과 개선이 장려되는 문화</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 데이터와 논리에 기반한 객관적 판단</li>
                <li><strong>커뮤니케이션:</strong> 간결하고 핵심적인 소통 선호</li>
                <li><strong>리더십:</strong> 비전 제시형, 목표 지향적 리더십</li>
                <li><strong>협업:</strong> 독립적 업무 선호, 필요시 효율적 협업</li>
            </ul>
        `
    },
    "INTP": {
        name: "논리학자형",
        title: "창의적인 문제 해결사",
        keywords: ["논리적", "창의적", "분석적", "유연한"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>뛰어난 논리적 사고와 분석 능력</li>
                <li>창의적이고 독창적인 아이디어</li>
                <li>이론과 개념에 대한 깊은 관심</li>
                <li>객관적이고 비판적인 사고</li>
                <li>지적 호기심과 탐구 정신</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>복잡한 문제의 근본 원인 파악</li>
                <li>혁신적인 솔루션 개발</li>
                <li>시스템과 프로세스 최적화</li>
                <li>객관적인 분석과 평가</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>지적 자극이 있는 도전적 과제</li>
                <li>유연하고 자율적인 근무 환경</li>
                <li>창의성을 발휘할 수 있는 기회</li>
                <li>논리와 효율성이 중시되는 문화</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 논리적 분석과 다각도 검토</li>
                <li><strong>커뮤니케이션:</strong> 정확하고 논리적인 설명</li>
                <li><strong>리더십:</strong> 전문성 기반의 조언형 리더십</li>
                <li><strong>협업:</strong> 아이디어 중심의 유연한 협업</li>
            </ul>
        `
    },
    "ENTJ": {
        name: "지휘관형",
        title: "카리스마 있는 리더",
        keywords: ["리더십", "결단력", "전략적", "효율적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>타고난 리더십과 카리스마</li>
                <li>강한 추진력과 결단력</li>
                <li>전략적 사고와 장기 계획 능력</li>
                <li>효율성과 성과 중시</li>
                <li>도전적이고 야심찬 목표 설정</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>조직 전체를 이끄는 리더십</li>
                <li>명확한 비전과 방향 제시</li>
                <li>빠른 의사결정과 실행력</li>
                <li>위기 상황에서의 강한 대응력</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>권한과 책임이 명확한 환경</li>
                <li>성과와 효율이 중시되는 문화</li>
                <li>도전적인 목표와 경쟁적 환경</li>
                <li>빠른 의사결정이 가능한 구조</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 신속하고 결단력 있는 판단</li>
                <li><strong>커뮤니케이션:</strong> 직접적이고 명확한 지시</li>
                <li><strong>리더십:</strong> 비전 제시형, 성과 지향적</li>
                <li><strong>협업:</strong> 목표 달성 중심의 효율적 협업</li>
            </ul>
        `
    },
    "ENTP": {
        name: "토론자형",
        title: "혁신적인 아이디어 뱅크",
        keywords: ["혁신적", "논쟁적", "창의적", "도전적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>끊임없는 아이디어와 창의성</li>
                <li>지적 토론과 논쟁을 즐김</li>
                <li>혁신과 변화를 추구</li>
                <li>빠른 사고와 언변</li>
                <li>다양한 가능성 탐색</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>브레인스토밍과 아이디어 창출</li>
                <li>기존 관행에 대한 도전</li>
                <li>창의적 문제 해결</li>
                <li>변화와 혁신 주도</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>자유로운 아이디어 교환</li>
                <li>지적 도전과 토론이 장려되는 문화</li>
                <li>유연하고 역동적인 환경</li>
                <li>혁신이 중시되는 조직</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 다양한 대안 검토와 창의적 접근</li>
                <li><strong>커뮤니케이션:</strong> 활발한 토론과 아이디어 공유</li>
                <li><strong>리더십:</strong> 혁신 주도형, 영감 제공</li>
                <li><strong>협업:</strong> 아이디어 중심의 역동적 협업</li>
            </ul>
        `
    },
    "INFJ": {
        name: "옹호자형",
        title: "통찰력 있는 조언자",
        keywords: ["통찰력", "이상적", "헌신적", "조화로운"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>깊은 통찰력과 직관</li>
                <li>타인에 대한 이해와 공감</li>
                <li>이상과 가치 중시</li>
                <li>조용하지만 강한 신념</li>
                <li>장기적 비전과 의미 추구</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀원들의 잠재력 발견과 개발</li>
                <li>조직 문화와 가치 구축</li>
                <li>갈등 조정과 화합 도모</li>
                <li>의미 있는 변화 추진</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>가치와 의미가 있는 업무</li>
                <li>조화롭고 협력적인 분위기</li>
                <li>독립적으로 집중할 수 있는 환경</li>
                <li>성장과 발전이 장려되는 문화</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 가치와 영향을 고려한 신중한 판단</li>
                <li><strong>커뮤니케이션:</strong> 깊이 있고 의미 있는 소통</li>
                <li><strong>리더십:</strong> 비전과 가치 중심의 조용한 리더십</li>
                <li><strong>협업:</strong> 신뢰 기반의 깊은 협력 관계</li>
            </ul>
        `
    },
    "INFP": {
        name: "중재자형",
        title: "이상적인 가치 추구자",
        keywords: ["이상적", "창의적", "공감적", "유연한"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>강한 개인 가치관과 신념</li>
                <li>창의성과 상상력</li>
                <li>깊은 공감 능력</li>
                <li>유연하고 적응력 있는 사고</li>
                <li>진정성과 의미 추구</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>창의적 아이디어와 혁신</li>
                <li>팀 내 화합과 조화 도모</li>
                <li>개인별 맞춤 지원과 멘토링</li>
                <li>조직 가치와 문화 개선</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>개인의 가치를 존중하는 환경</li>
                <li>창의성을 발휘할 수 있는 자유</li>
                <li>의미 있고 가치 있는 업무</li>
                <li>협력적이고 지지적인 분위기</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 가치와 감정을 고려한 판단</li>
                <li><strong>커뮤니케이션:</strong> 진솔하고 공감적인 소통</li>
                <li><strong>리더십:</strong> 영감과 동기 부여형 리더십</li>
                <li><strong>협업:</strong> 개인의 강점을 살리는 유연한 협업</li>
            </ul>
        `
    },
    "ENFJ": {
        name: "주인공형",
        title: "카리스마 있는 멘토",
        keywords: ["카리스마", "배려심", "리더십", "열정적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>타고난 리더십과 카리스마</li>
                <li>타인의 성장과 발전에 관심</li>
                <li>뛰어난 대인관계 능력</li>
                <li>열정과 긍정적 에너지</li>
                <li>조화와 협력 추구</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀 동기부여와 영감 제공</li>
                <li>효과적인 커뮤니케이션과 설득</li>
                <li>인재 개발과 멘토링</li>
                <li>조직 문화 개선과 팀빌딩</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>협력과 팀워크가 중시되는 환경</li>
                <li>사람들과 활발히 교류하는 역할</li>
                <li>긍정적이고 지지적인 분위기</li>
                <li>성장과 발전 기회가 있는 조직</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 구성원의 니즈와 조화를 고려</li>
                <li><strong>커뮤니케이션:</strong> 열정적이고 영감을 주는 소통</li>
                <li><strong>리더십:</strong> 섬김과 멘토링 중심 리더십</li>
                <li><strong>협업:</strong> 팀원의 강점을 끌어내는 협력</li>
            </ul>
        `
    },
    "ENFP": {
        name: "활동가형",
        title: "열정적인 동기부여자",
        keywords: ["열정적", "창의적", "사교적", "자유로운"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>넘치는 열정과 에너지</li>
                <li>창의적이고 혁신적인 사고</li>
                <li>뛰어난 대인관계 능력</li>
                <li>자유롭고 유연한 접근</li>
                <li>가능성과 잠재력 발견</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀 분위기 메이커와 동기부여</li>
                <li>창의적 아이디어 생성</li>
                <li>변화와 혁신 주도</li>
                <li>네트워킹과 관계 구축</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>자유롭고 창의적인 분위기</li>
                <li>다양한 사람들과의 교류</li>
                <li>유연하고 변화가 있는 업무</li>
                <li>긍정적이고 열린 문화</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 직관과 가능성을 중시</li>
                <li><strong>커뮤니케이션:</strong> 열정적이고 긍정적인 소통</li>
                <li><strong>리더십:</strong> 영감과 비전 제시형</li>
                <li><strong>협업:</strong> 에너지와 창의성을 나누는 협업</li>
            </ul>
        `
    },
    "ISTJ": {
        name: "관리자형",
        title: "신뢰할 수 있는 실행자",
        keywords: ["책임감", "체계적", "신뢰성", "실용적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>강한 책임감과 신뢰성</li>
                <li>체계적이고 조직적인 업무 처리</li>
                <li>규칙과 전통 존중</li>
                <li>실용적이고 현실적인 접근</li>
                <li>꼼꼼하고 정확한 업무 수행</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>안정적이고 일관된 업무 수행</li>
                <li>프로세스와 시스템 구축</li>
                <li>품질 관리와 표준화</li>
                <li>신뢰할 수 있는 업무 완수</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>명확한 규칙과 절차가 있는 환경</li>
                <li>안정적이고 예측 가능한 업무</li>
                <li>체계적인 조직 구조</li>
                <li>전통과 경험이 존중되는 문화</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 사실과 경험에 기반한 신중한 판단</li>
                <li><strong>커뮤니케이션:</strong> 명확하고 구체적인 소통</li>
                <li><strong>리더십:</strong> 모범과 책임감으로 이끄는 리더십</li>
                <li><strong>협업:</strong> 역할과 책임이 명확한 협업</li>
            </ul>
        `
    },
    "ISFJ": {
        name: "수호자형",
        title: "헌신적인 지원자",
        keywords: ["헌신적", "배려심", "실용적", "협조적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>타인에 대한 깊은 배려와 봉사</li>
                <li>조용하지만 헌신적인 지원</li>
                <li>실용적이고 세심한 접근</li>
                <li>조화와 안정 추구</li>
                <li>신뢰성과 일관성</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀원 지원과 돌봄</li>
                <li>세부사항 관리와 실행</li>
                <li>조직 내 화합과 안정 유지</li>
                <li>꾸준하고 신뢰할 수 있는 성과</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>협력적이고 조화로운 분위기</li>
                <li>명확한 역할과 기대치</li>
                <li>안정적이고 지지적인 환경</li>
                <li>실질적인 도움을 줄 수 있는 업무</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 타인의 니즈와 실용성 고려</li>
                <li><strong>커뮤니케이션:</strong> 따뜻하고 배려심 있는 소통</li>
                <li><strong>리더십:</strong> 섬김과 지원 중심의 리더십</li>
                <li><strong>협업:</strong> 조화롭고 협조적인 팀워크</li>
            </ul>
        `
    },
    "ESTJ": {
        name: "경영자형",
        title: "효율적인 조직 관리자",
        keywords: ["리더십", "조직적", "실행력", "효율적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>강한 리더십과 조직 관리 능력</li>
                <li>효율성과 생산성 중시</li>
                <li>명확한 목표와 계획 수립</li>
                <li>빠른 의사결정과 실행</li>
                <li>규칙과 질서 확립</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>조직 구조와 프로세스 최적화</li>
                <li>팀 관리와 성과 달성</li>
                <li>명확한 지시와 통제</li>
                <li>위기 상황 대처와 문제 해결</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>체계적이고 조직화된 환경</li>
                <li>명확한 위계와 책임 구조</li>
                <li>성과와 효율이 중시되는 문화</li>
                <li>빠른 의사결정이 가능한 시스템</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 실용적이고 신속한 판단</li>
                <li><strong>커뮤니케이션:</strong> 직접적이고 명확한 지시</li>
                <li><strong>리더십:</strong> 권위와 책임감 있는 리더십</li>
                <li><strong>협업:</strong> 목표 중심의 효율적 팀워크</li>
            </ul>
        `
    },
    "ESFJ": {
        name: "집정관형",
        title: "친근한 협력자",
        keywords: ["친근함", "협력적", "책임감", "조화"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>뛰어난 대인관계와 소통 능력</li>
                <li>팀 화합과 협력 중시</li>
                <li>책임감과 신뢰성</li>
                <li>타인의 니즈에 민감</li>
                <li>전통과 조화 존중</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀 분위기 조성과 관계 관리</li>
                <li>효과적인 커뮤니케이션</li>
                <li>갈등 중재와 화합 도모</li>
                <li>고객 서비스와 대외 관계</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>협력적이고 친근한 분위기</li>
                <li>명확한 기대와 구조</li>
                <li>팀워크가 중시되는 문화</li>
                <li>인정과 감사가 표현되는 환경</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 합의와 조화를 추구하는 판단</li>
                <li><strong>커뮤니케이션:</strong> 따뜻하고 포용적인 소통</li>
                <li><strong>리더십:</strong> 지원과 협력 중심 리더십</li>
                <li><strong>협업:</strong> 모두를 포함하는 팀워크</li>
            </ul>
        `
    },
    "ISTP": {
        name: "장인형",
        title: "실용적인 문제 해결사",
        keywords: ["실용적", "독립적", "논리적", "유연한"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>실용적이고 현실적인 문제 해결</li>
                <li>독립적이고 자율적인 성향</li>
                <li>논리적이고 분석적인 사고</li>
                <li>유연하고 적응력 있는 대응</li>
                <li>도구와 시스템에 대한 이해</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>실질적인 문제 해결과 개선</li>
                <li>위기 상황에서의 침착한 대응</li>
                <li>효율적인 프로세스 개선</li>
                <li>독립적인 업무 수행</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>자율성이 보장되는 환경</li>
                <li>실무 중심의 구체적인 업무</li>
                <li>유연한 근무 조건</li>
                <li>최소한의 감독과 간섭</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 논리와 효율성 기반 판단</li>
                <li><strong>커뮤니케이션:</strong> 간결하고 실용적인 소통</li>
                <li><strong>리더십:</strong> 실무 전문성 기반 리더십</li>
                <li><strong>협업:</strong> 필요시 효율적인 협력</li>
            </ul>
        `
    },
    "ISFP": {
        name: "모험가형",
        title: "유연한 조화 추구자",
        keywords: ["유연함", "창의적", "배려심", "겸손함"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>유연하고 개방적인 사고</li>
                <li>조용하지만 따뜻한 배려</li>
                <li>창의적이고 예술적 감각</li>
                <li>개인 가치와 진정성 중시</li>
                <li>현재에 충실한 실용적 접근</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>실용적이면서도 창의적인 해결책</li>
                <li>팀 내 조화와 지원</li>
                <li>세심한 관찰과 개선</li>
                <li>유연한 적응과 대응</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>자유롭고 유연한 분위기</li>
                <li>개인의 가치가 존중되는 환경</li>
                <li>협력적이고 지지적인 팀</li>
                <li>창의성을 발휘할 수 있는 기회</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 가치와 실용성을 균형있게 고려</li>
                <li><strong>커뮤니케이션:</strong> 조용하지만 진솔한 소통</li>
                <li><strong>리더십:</strong> 모범과 지원으로 이끄는 리더십</li>
                <li><strong>협업:</strong> 조화롭고 유연한 협력</li>
            </ul>
        `
    },
    "ESTP": {
        name: "사업가형",
        title: "행동 중심의 실행자",
        keywords: ["행동적", "실용적", "적응력", "대담함"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>즉각적인 행동과 실행력</li>
                <li>현실적이고 실용적인 접근</li>
                <li>뛰어난 적응력과 순발력</li>
                <li>위험을 감수하는 대담함</li>
                <li>현장에서의 문제 해결 능력</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>위기 상황 대처와 즉각 대응</li>
                <li>실무 중심의 빠른 실행</li>
                <li>현장에서의 리더십</li>
                <li>네트워킹과 협상 능력</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>역동적이고 변화가 많은 환경</li>
                <li>즉각적인 결과를 볼 수 있는 업무</li>
                <li>현장 중심의 활동적인 역할</li>
                <li>자율성과 유연성이 있는 구조</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 빠르고 실용적인 판단</li>
                <li><strong>커뮤니케이션:</strong> 직접적이고 행동 중심적</li>
                <li><strong>리더십:</strong> 현장 중심의 실행형 리더십</li>
                <li><strong>협업:</strong> 결과 중심의 실무적 협력</li>
            </ul>
        `
    },
    "ESFP": {
        name: "연예인형",
        title: "열정적인 분위기 메이커",
        keywords: ["열정적", "사교적", "즉흥적", "긍정적"],
        description: `
            <h3>핵심 특성</h3>
            <ul>
                <li>밝고 긍정적인 에너지</li>
                <li>뛰어난 대인관계 능력</li>
                <li>즉흥적이고 유연한 대응</li>
                <li>현재를 즐기는 낙관적 태도</li>
                <li>실용적이면서도 창의적</li>
            </ul>
            
            <h3>조직 내 강점</h3>
            <ul>
                <li>팀 분위기 활성화</li>
                <li>고객 대응과 서비스</li>
                <li>유연한 문제 해결</li>
                <li>긍정적 조직문화 조성</li>
            </ul>
            
            <h3>선호하는 업무 환경</h3>
            <ul>
                <li>활기차고 사교적인 분위기</li>
                <li>다양한 사람들과의 교류</li>
                <li>유연하고 자유로운 환경</li>
                <li>즉각적인 피드백과 인정</li>
            </ul>
        `,
        workStyle: `
            <h3>업무 스타일</h3>
            <ul>
                <li><strong>의사결정:</strong> 현실적이고 사람 중심적 판단</li>
                <li><strong>커뮤니케이션:</strong> 열정적이고 친근한 소통</li>
                <li><strong>리더십:</strong> 동기부여와 긍정 에너지 제공</li>
                <li><strong>협업:</strong> 활발하고 유연한 팀워크</li>
            </ul>
        `
    }
};

// Fisher-Yates 알고리즘을 사용한 배열 셔플 함수
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}