// 앱 상태 관리
const app = {
    currentQuestion: 0,
    answers: [],
    scores: {
        E: 0, I: 0,  // 외향/내향
        S: 0, N: 0,  // 감각/직관
        T: 0, F: 0,  // 사고/감정
        J: 0, P: 0   // 판단/인식
    },
    shuffledQuestions: [], // 셔플된 문항 배열
    userName: '', // 사용자 이름
    mbtiType: '' // MBTI 유형
};

// DOM 요소
const screens = {
    start: document.getElementById('startScreen'),
    test: document.getElementById('testScreen'),
    result: document.getElementById('resultScreen')
};

// 화면 전환 함수
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// 검사 시작
document.getElementById('startBtn').addEventListener('click', () => {
    // 사용자 이름 저장
    const nameInput = document.getElementById('userName');
    app.userName = nameInput.value.trim() || '익명';
    
    // 상태 초기화
    app.currentQuestion = 0;
    app.answers = [];
    app.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    app.autoProgress = true;
    app.optionMappings = {}; // 옵션 매핑 초기화
    
    // 문항 순서 셔플
    app.shuffledQuestions = shuffleArray(questions);
    
    console.log('검사 시작 - 모든 데이터 초기화됨');
    console.log('문항 순서가 무작위로 섞였습니다.');
    console.log('사용자 이름:', app.userName);
    
    showScreen('test');
    displayQuestion(0);
});

// 문항 표시
function displayQuestion(index) {
    const question = app.shuffledQuestions[index];
    const questionNumber = document.getElementById('questionNumber');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    // 문항 번호와 텍스트 업데이트
    questionNumber.textContent = `문항 ${index + 1}`;
    questionText.textContent = question.text;
    
    // 진행률 업데이트
    const progress = ((index + 1) / app.shuffledQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${index + 1} / ${app.shuffledQuestions.length}`;
    
    // 선택지를 셔플하여 생성
    optionsContainer.innerHTML = '';
    
    // 선택지 배열을 복사하고 셔플
    const shuffledOptions = shuffleArray([...question.options]);
    
    // 원래 인덱스를 추적하기 위한 매핑 생성
    const originalIndices = new Map();
    shuffledOptions.forEach((option, shuffledIndex) => {
        const originalIndex = question.options.indexOf(option);
        originalIndices.set(shuffledIndex, originalIndex);
    });
    
    // 현재 문항의 셔플 정보 저장
    if (!app.optionMappings) app.optionMappings = {};
    app.optionMappings[index] = originalIndices;
    
    shuffledOptions.forEach((option, optionIndex) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <input type="radio" id="option${optionIndex}" name="question${index}" value="${optionIndex}">
            <label for="option${optionIndex}">${option.text}</label>
        `;
        
        // 이전에 선택한 답변이 있으면 체크
        const originalOptionIndex = originalIndices.get(optionIndex);
        if (app.answers[index] === originalOptionIndex) {
            optionDiv.querySelector('input').checked = true;
            optionDiv.classList.add('selected');
        }
        
        // 라디오 버튼의 change 이벤트만 처리 (중복 방지)
        const radioInput = optionDiv.querySelector('input');
        radioInput.addEventListener('change', (e) => {
            if (e.target.checked) {
                selectOption(originalIndices.get(optionIndex));
            }
        });
        
        // 옵션 div 클릭 시 라디오 버튼 체크
        optionDiv.addEventListener('click', (e) => {
            // 라디오 버튼이나 라벨을 직접 클릭한 경우는 무시
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL') {
                return;
            }
            radioInput.checked = true;
            radioInput.dispatchEvent(new Event('change'));
        });
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // 네비게이션 버튼 상태 업데이트
    updateNavigationButtons();
}

// 선택지 선택 처리
function selectOption(originalOptionIndex) {
    // 현재 문항 번호 사용
    const currentQ = app.currentQuestion;
    
    // 답변 저장 (원래 옵션 인덱스로 저장)
    app.answers[currentQ] = originalOptionIndex;
    console.log(`문항 ${currentQ + 1} 답변 저장: 원래 선택지 ${originalOptionIndex + 1}`);
    
    // 다음 버튼 활성화
    document.getElementById('nextBtn').disabled = false;
    
    // 모든 옵션 스타일 초기화
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // 현재 화면에 표시된 순서에서 선택된 옵션 찾기
    const currentMapping = app.optionMappings[currentQ];
    let displayIndex = -1;
    currentMapping.forEach((origIdx, dispIdx) => {
        if (origIdx === originalOptionIndex) {
            displayIndex = dispIdx;
        }
    });
    
    // 선택된 옵션 스타일 적용
    if (displayIndex !== -1) {
        document.querySelectorAll('.option')[displayIndex].classList.add('selected');
    }
    
    // 자동으로 다음 문항으로 이동
    if (app.autoProgress !== false) {  // 자동 진행 플래그 확인
        setTimeout(() => {
            // 현재 문항이 변경되지 않았는지 확인
            if (app.currentQuestion === currentQ) {
                if (app.currentQuestion < app.shuffledQuestions.length - 1) {
                    app.currentQuestion++;
                    displayQuestion(app.currentQuestion);
                } else {
                    // 마지막 문항인 경우 검사 완료
                    calculateResults();
                    showResults();
                }
            }
        }, 300); // 300ms 딜레이로 선택 효과를 보여준 후 이동
    }
}

// 네비게이션 버튼 업데이트
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // 이전 버튼
    prevBtn.disabled = app.currentQuestion === 0;
    
    // 다음 버튼
    if (app.answers[app.currentQuestion] !== undefined) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }
    
    // 마지막 문항에서는 '완료'로 변경
    if (app.currentQuestion === app.shuffledQuestions.length - 1) {
        nextBtn.innerHTML = '완료 <i class="fas fa-check"></i>';
    } else {
        nextBtn.innerHTML = '다음 <i class="fas fa-arrow-right"></i>';
    }
}

// 이전 버튼 클릭
document.getElementById('prevBtn').addEventListener('click', () => {
    if (app.currentQuestion > 0) {
        app.autoProgress = false; // 자동 진행 일시 중지
        app.currentQuestion--;
        displayQuestion(app.currentQuestion);
        setTimeout(() => {
            app.autoProgress = true; // 자동 진행 재개
        }, 500);
    }
});

// 다음 버튼 클릭
document.getElementById('nextBtn').addEventListener('click', () => {
    app.autoProgress = false; // 자동 진행 일시 중지
    
    if (app.currentQuestion < app.shuffledQuestions.length - 1) {
        app.currentQuestion++;
        displayQuestion(app.currentQuestion);
    } else {
        // 검사 완료
        calculateResults();
        showResults();
    }
    
    setTimeout(() => {
        app.autoProgress = true; // 자동 진행 재개
    }, 500);
});

// 결과 계산
function calculateResults() {
    // 점수 초기화
    app.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    console.log('=== 결과 계산 시작 ===');
    console.log('총 문항 수:', app.shuffledQuestions.length);
    console.log('총 답변 수:', app.answers.length);
    
    // 모든 문항에 대해 점수 계산
    for (let i = 0; i < app.shuffledQuestions.length; i++) {
        const answerIndex = app.answers[i];
        
        if (answerIndex !== undefined && answerIndex !== null) {
            const question = app.shuffledQuestions[i];
            const selectedOption = question.options[answerIndex];
            
            if (selectedOption) {
                app.scores[selectedOption.type] += selectedOption.score;
                console.log(`문항 ${i + 1}: ${selectedOption.type}형 +${selectedOption.score}점`);
            }
        }
    }
    
    // MBTI 유형 결정
    let mbtiType = '';
    mbtiType += app.scores.E > app.scores.I ? 'E' : 'I';
    mbtiType += app.scores.S > app.scores.N ? 'S' : 'N';
    mbtiType += app.scores.T > app.scores.F ? 'T' : 'F';
    mbtiType += app.scores.J > app.scores.P ? 'J' : 'P';
    
    app.mbtiType = mbtiType;
    
    console.log('최종 점수:', app.scores);
    console.log('MBTI 유형:', mbtiType);
    console.log('=== 결과 계산 완료 ===');
}

// 결과 표시
function showResults() {
    showScreen('result');
    
    const typeInfo = mbtiTypes[app.mbtiType];
    
    if (!typeInfo) {
        console.error('유형 정보를 찾을 수 없습니다:', app.mbtiType);
        alert('결과 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
        return;
    }
    
    // 유형 정보 표시
    document.getElementById('typeName').textContent = `${app.mbtiType} - ${typeInfo.name}`;
    document.getElementById('typeTitle').textContent = typeInfo.title;
    
    // 각 차원별 점수 계산
    const dimensions = {
        EI: { 
            E: Math.round((app.scores.E / (app.scores.E + app.scores.I)) * 100),
            I: Math.round((app.scores.I / (app.scores.E + app.scores.I)) * 100),
            label: '외향(E) vs 내향(I)'
        },
        SN: { 
            S: Math.round((app.scores.S / (app.scores.S + app.scores.N)) * 100),
            N: Math.round((app.scores.N / (app.scores.S + app.scores.N)) * 100),
            label: '감각(S) vs 직관(N)'
        },
        TF: { 
            T: Math.round((app.scores.T / (app.scores.T + app.scores.F)) * 100),
            F: Math.round((app.scores.F / (app.scores.T + app.scores.F)) * 100),
            label: '사고(T) vs 감정(F)'
        },
        JP: { 
            J: Math.round((app.scores.J / (app.scores.J + app.scores.P)) * 100),
            P: Math.round((app.scores.P / (app.scores.J + app.scores.P)) * 100),
            label: '판단(J) vs 인식(P)'
        }
    };
    
    // 점수 막대 표시 (MBTI 차원별로 재구성)
    const scoresHTML = `
        <div class="mbti-dimensions">
            <div class="dimension-item">
                <span class="dimension-label">${dimensions.EI.label}</span>
                <div class="dimension-bar">
                    <div class="score-fill e-score" style="width: ${dimensions.EI.E}%; background: linear-gradient(90deg, #e74c3c, #c0392b);">
                        <span class="score-text">E ${dimensions.EI.E}%</span>
                    </div>
                    <div class="score-fill i-score" style="width: ${dimensions.EI.I}%; background: linear-gradient(90deg, #3498db, #2980b9);">
                        <span class="score-text">I ${dimensions.EI.I}%</span>
                    </div>
                </div>
            </div>
            <div class="dimension-item">
                <span class="dimension-label">${dimensions.SN.label}</span>
                <div class="dimension-bar">
                    <div class="score-fill s-score" style="width: ${dimensions.SN.S}%; background: linear-gradient(90deg, #f39c12, #e67e22);">
                        <span class="score-text">S ${dimensions.SN.S}%</span>
                    </div>
                    <div class="score-fill n-score" style="width: ${dimensions.SN.N}%; background: linear-gradient(90deg, #9b59b6, #8e44ad);">
                        <span class="score-text">N ${dimensions.SN.N}%</span>
                    </div>
                </div>
            </div>
            <div class="dimension-item">
                <span class="dimension-label">${dimensions.TF.label}</span>
                <div class="dimension-bar">
                    <div class="score-fill t-score" style="width: ${dimensions.TF.T}%; background: linear-gradient(90deg, #2ecc71, #27ae60);">
                        <span class="score-text">T ${dimensions.TF.T}%</span>
                    </div>
                    <div class="score-fill f-score" style="width: ${dimensions.TF.F}%; background: linear-gradient(90deg, #e91e63, #c2185b);">
                        <span class="score-text">F ${dimensions.TF.F}%</span>
                    </div>
                </div>
            </div>
            <div class="dimension-item">
                <span class="dimension-label">${dimensions.JP.label}</span>
                <div class="dimension-bar">
                    <div class="score-fill j-score" style="width: ${dimensions.JP.J}%; background: linear-gradient(90deg, #34495e, #2c3e50);">
                        <span class="score-text">J ${dimensions.JP.J}%</span>
                    </div>
                    <div class="score-fill p-score" style="width: ${dimensions.JP.P}%; background: linear-gradient(90deg, #16a085, #1abc9c);">
                        <span class="score-text">P ${dimensions.JP.P}%</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('resultScores').innerHTML = scoresHTML;
    
    // 설명 표시
    document.getElementById('resultDescription').innerHTML = typeInfo.description;
    document.getElementById('interactionGuide').innerHTML = typeInfo.workStyle;
    
    // 차트 그리기
    drawResultChart(dimensions);
}

// 결과 차트 그리기
function drawResultChart(dimensions) {
    const ctx = document.getElementById('resultChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['외향/내향', '감각/직관', '사고/감정', '판단/인식'],
            datasets: [
                {
                    label: app.mbtiType[0] === 'E' ? '외향(E)' : '내향(I)',
                    data: [app.mbtiType[0] === 'E' ? dimensions.EI.E : -dimensions.EI.I, 0, 0, 0],
                    backgroundColor: app.mbtiType[0] === 'E' ? '#e74c3c' : '#3498db'
                },
                {
                    label: app.mbtiType[1] === 'S' ? '감각(S)' : '직관(N)',
                    data: [0, app.mbtiType[1] === 'S' ? dimensions.SN.S : -dimensions.SN.N, 0, 0],
                    backgroundColor: app.mbtiType[1] === 'S' ? '#f39c12' : '#9b59b6'
                },
                {
                    label: app.mbtiType[2] === 'T' ? '사고(T)' : '감정(F)',
                    data: [0, 0, app.mbtiType[2] === 'T' ? dimensions.TF.T : -dimensions.TF.F, 0],
                    backgroundColor: app.mbtiType[2] === 'T' ? '#2ecc71' : '#e91e63'
                },
                {
                    label: app.mbtiType[3] === 'J' ? '판단(J)' : '인식(P)',
                    data: [0, 0, 0, app.mbtiType[3] === 'J' ? dimensions.JP.J : -dimensions.JP.P],
                    backgroundColor: app.mbtiType[3] === 'J' ? '#34495e' : '#16a085'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    min: -100,
                    ticks: {
                        callback: function(value) {
                            return Math.abs(value) + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: true
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + Math.abs(context.parsed.y) + '%';
                        }
                    }
                }
            }
        }
    });
}

// 인쇄 기능
document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// 결과 복사 기능
document.getElementById('copyBtn').addEventListener('click', () => {
    const typeInfo = mbtiTypes[app.mbtiType];
    
    const resultText = `MBTI 기반 조직업무성향 검사 결과

나의 유형: ${app.mbtiType} - ${typeInfo.name}
${typeInfo.title}

주요 특성:
${typeInfo.keywords.join(', ')}

※ 이 검사는 개인의 업무 성향을 이해하는 참고 자료이며, 절대적인 평가 도구가 아닙니다.`;
    
    navigator.clipboard.writeText(resultText).then(() => {
        // 복사 성공 피드백
        const copyBtn = document.getElementById('copyBtn');
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> 복사됨!';
        copyBtn.style.backgroundColor = '#27ae60';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.backgroundColor = '';
        }, 2000);
    }).catch(err => {
        alert('복사에 실패했습니다. 다시 시도해주세요.');
    });
});

// 다시 시작
document.getElementById('restartBtn').addEventListener('click', () => {
    // 상태 초기화
    app.currentQuestion = 0;
    app.answers = [];
    app.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    app.autoProgress = true;
    app.shuffledQuestions = [];
    app.optionMappings = {};
    app.mbtiType = '';
    
    console.log('검사 재시작 - 모든 데이터 초기화됨');
    
    // 시작 화면으로
    showScreen('start');
});

// 키보드 네비게이션
document.addEventListener('keydown', (e) => {
    if (screens.test.classList.contains('active')) {
        if (e.key === 'ArrowLeft' && !document.getElementById('prevBtn').disabled) {
            document.getElementById('prevBtn').click();
        } else if (e.key === 'ArrowRight' && !document.getElementById('nextBtn').disabled) {
            document.getElementById('nextBtn').click();
        } else if (e.key >= '1' && e.key <= '2') {
            const optionIndex = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option input');
            if (options[optionIndex]) {
                options[optionIndex].click();
            }
        }
    }
});

// GitHub Issues 저장 기능
document.getElementById('saveGithubBtn').addEventListener('click', () => {
    const modal = document.getElementById('githubModal');
    modal.classList.add('active');
    
    // 저장된 설정 불러오기
    const savedToken = localStorage.getItem('githubToken');
    const savedRepo = localStorage.getItem('githubRepo');
    
    if (savedToken) {
        document.getElementById('githubToken').value = savedToken;
    }
    if (savedRepo) {
        document.getElementById('githubRepo').value = savedRepo;
    }
});

// 저장 방식 변경 시 Issue 번호 입력란 표시/숨김
document.getElementById('saveMode').addEventListener('change', (e) => {
    const issueNumberGroup = document.getElementById('issueNumberGroup');
    if (e.target.value === 'comment') {
        issueNumberGroup.style.display = 'block';
    } else {
        issueNumberGroup.style.display = 'none';
    }
});

// 모달 취소
document.getElementById('cancelGithubBtn').addEventListener('click', () => {
    const modal = document.getElementById('githubModal');
    modal.classList.remove('active');
    document.getElementById('githubStatus').className = 'status-message';
});

// GitHub Issues에 저장
document.getElementById('confirmGithubBtn').addEventListener('click', async () => {
    const token = document.getElementById('githubToken').value.trim();
    const repo = document.getElementById('githubRepo').value.trim();
    const saveMode = document.getElementById('saveMode').value;
    const issueNumber = document.getElementById('issueNumber').value;
    const statusDiv = document.getElementById('githubStatus');
    
    if (!token || !repo) {
        statusDiv.className = 'status-message error';
        statusDiv.textContent = '저장소와 토큰을 모두 입력해주세요.';
        return;
    }
    
    if (saveMode === 'comment' && !issueNumber) {
        statusDiv.className = 'status-message error';
        statusDiv.textContent = 'Issue 번호를 입력해주세요.';
        return;
    }
    
    // 설정 저장
    localStorage.setItem('githubToken', token);
    localStorage.setItem('githubRepo', repo);
    
    // 결과 데이터 준비
    const typeInfo = mbtiTypes[app.mbtiType];
    const resultData = {
        name: app.userName,
        date: new Date().toLocaleString('ko-KR'),
        mbtiType: app.mbtiType,
        typeName: typeInfo.name,
        title: typeInfo.title,
        scores: app.scores,
        answers: app.answers.map((ans, idx) => ({
            question: app.shuffledQuestions[idx].text,
            answer: app.shuffledQuestions[idx].options[ans].text
        }))
    };
    
    // Markdown 형식 내용
    const content = `## 🧠 MBTI 검사 결과: ${resultData.name}

### 📊 기본 정보
- **이름**: ${resultData.name}
- **검사 일시**: ${resultData.date}
- **MBTI 유형**: ${resultData.mbtiType}
- **유형 이름**: ${resultData.typeName}
- **설명**: ${resultData.title}

### 📈 차원별 점수
| 차원 | 점수 |
|------|------|
| 외향(E) vs 내향(I) | E: ${app.scores.E} / I: ${app.scores.I} |
| 감각(S) vs 직관(N) | S: ${app.scores.S} / N: ${app.scores.N} |
| 사고(T) vs 감정(F) | T: ${app.scores.T} / F: ${app.scores.F} |
| 판단(J) vs 인식(P) | J: ${app.scores.J} / P: ${app.scores.P} |

### 📝 응답 내역
<details>
<summary>전체 응답 보기</summary>

${resultData.answers.map((item, idx) => `
**${idx + 1}. ${item.question}**
> ${item.answer}
`).join('\n')}

</details>

---
<sub>이 결과는 ${resultData.date}에 생성되었습니다.</sub>`;
    
    statusDiv.className = 'status-message loading';
    statusDiv.textContent = saveMode === 'new' ? '새 Issue 생성 중...' : '댓글 추가 중...';
    
    try {
        let response;
        let result;
        
        if (saveMode === 'new') {
            // 새 Issue 생성
            response = await fetch(`https://api.github.com/repos/${repo}/issues`, {
                method: 'POST',
                headers: {
                    'Authorization': `token ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: `[MBTI 검사 결과] ${resultData.name} - ${resultData.mbtiType}`,
                    body: content,
                    labels: ['mbti-result', resultData.mbtiType]
                })
            });
        } else {
            // 기존 Issue에 댓글 추가
            response = await fetch(`https://api.github.com/repos/${repo}/issues/${issueNumber}/comments`, {
                method: 'POST',
                headers: {
                    'Authorization': `token ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    body: content
                })
            });
        }
        
        if (response.ok) {
            result = await response.json();
            statusDiv.className = 'status-message success';
            statusDiv.innerHTML = `성공적으로 저장되었습니다! <a href="${result.html_url}" target="_blank">결과 보기 <i class="fas fa-external-link-alt"></i></a>`;
            
            // 3초 후 모달 닫기
            setTimeout(() => {
                document.getElementById('githubModal').classList.remove('active');
                statusDiv.className = 'status-message';
            }, 3000);
        } else {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
    } catch (error) {
        statusDiv.className = 'status-message error';
        statusDiv.textContent = `저장 실패: ${error.message}`;
        console.error('GitHub Issues 저장 오류:', error);
    }
});

// 모달 바깥 클릭 시 닫기
document.getElementById('githubModal').addEventListener('click', (e) => {
    if (e.target.id === 'githubModal') {
        e.target.classList.remove('active');
        document.getElementById('githubStatus').className = 'status-message';
    }
});