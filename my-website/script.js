// ======================================================
// 1. 공통 데이터 및 변수 정의 (사용자 지정 내용)
// ======================================================

// 60개 토글 목록
const TOGGLE_NAMES = [
    "루시안 A. 더스크베인", "셀레네 V. 아벨로리아", "린 잭커먼", "엔셀 A. 앰브로즈",
    "캐릭터 E", "캐릭터 F", "캐릭터 G", "캐릭터 H", "캐릭터 I", "캐릭터 J",
    "캐릭터 K", "캐릭터 L", "캐릭터 M", "캐릭터 N", "캐릭터 O", "캐릭터 P",
    "캐릭터 Q", "캐릭터 R", "캐릭터 S", "캐릭터 T", "캐릭터 U", "캐릭터 V",
    "캐릭터 W", "캐릭터 X", "캐릭터 Y", "캐릭터 Z", "캐릭터 a", "캐릭터 b",
    "캐릭터 c", "캐릭터 d", "캐릭터 e", "캐릭터 f", "캐릭터 g", "캐릭터 h",
    "캐릭터 i", "캐릭터 j", "캐릭터 k", "캐릭터 l", "캐릭터 m", "캐릭터 n",
    "캐릭터 o", "캐릭터 p", "캐릭터 q", "캐릭터 r", "캐릭터 s", "캐릭터 t",
    "캐릭터 u", "캐릭터 v", "캐릭터 w", "캐릭터 x", "캐릭터 y", "캐릭터 z",
    "캐릭터 AA", "캐릭터 AB", "캐릭터 AC", "캐릭터 AD",
    "캐릭터 A1", "캐릭터 A2", "캐릭터 A3", "캐릭터 A4"
];

// 60개 사탕 목록
const CANDY_NAMES = [
    "사과맛 사탕", "딸기맛 사탕", "오렌지맛 사탕", "레몬맛 사탕", "민트맛 사탕",
    "초콜릿맛 사탕", "커피맛 사탕", "캐러멜맛 사탕", "땅콩맛 사탕", "라임맛 사탕",
    "망고맛 사탕", "자몽맛 사탕", "파인애플맛 사탕", "다크초콜릿맛 사탕", "요거트맛 사탕",
    "우유맛 사탕", "바닐라맛 사탕", "소다맛 사탕", "홍차맛 사탕", "닭꼬치맛 사탕",
    "쿠키맛 사탕", "팥맛 사탕", "꿀맛 사탕", "파맛 사탕", "마늘맛 사탕", "포도맛 사탕",
    "쌀맛 사탕", "양말맛 사탕", "치즈맛 사탕", "곰팡이 치즈맛 사탕", "왁스맛 사탕",
    "양배추맛 사탕", "호박맛 사탕", "아몬드맛 사탕", "썩은 달걀맛 사탕", "지하실 흙맛 사탕",
    "생선파이맛 사탕", "버섯맛 사탕", "가죽맛 사탕", "바닷물맛 사탕", "장화맛 사탕",
    "방아깨비맛 사탕", "고양이 수염맛 사탕", "굴맛 사탕", "사탕맛 사탕", "감자맛 사탕",
    "마석맛 사탕", "클로버맛 사탕", "옥수수맛 사탕", "나무맛 사탕", "토맛 사탕",
    "코딱지맛 사탕", "침묻은 교과서맛 사탕", "인형맛 사탕", "개구리맛 사탕", "동전맛 사탕",
    "땀맛 사탕", "메론맛 사탕", "물맛 사탕", "복숭아맛 사탕"
];


// ======================================================
// 2. draw.html (뽑기 화면) 로직
// ======================================================
const drawPageSetup = () => {
    // 요소를 찾기 전에 null인지 확인합니다.
    const toggleSelect = document.getElementById("list");
    const drawBtn = document.getElementById("drawBtn");
    
    if (!toggleSelect || !drawBtn) return; // draw.html이 아니거나 요소가 없으면 종료

    // 토글 옵션 추가
    TOGGLE_NAMES.forEach(name => {
        const opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name;
        toggleSelect.appendChild(opt);
    });

    // 뽑기 버튼 클릭 이벤트
    drawBtn.addEventListener("click", () => {
        const toggle = toggleSelect.value;
        if (!toggle || toggleSelect.selectedIndex === 0) { // '캐릭터 선택' 옵션이면 알림
            alert("캐릭터를 선택해주세요."); 
            return; 
        }

        const drawn = CANDY_NAMES[Math.floor(Math.random() * CANDY_NAMES.length)];

        const qDraw = encodeURIComponent(drawn);
        const qToggle = encodeURIComponent(toggle);

        window.location.href = `result.html?draw=${qDraw}&toggle=${qToggle}`;
    });
};


// ======================================================
// 3. records.html (기록 화면) 로직
// ======================================================
const recordsPageSetup = () => {
    const sidebar = document.getElementById('sidebar');
    const recordList = document.getElementById('recordList');
    const clearBtn = document.getElementById('clearBtn');
    
    if (!sidebar || !recordList) return; 

    let records = JSON.parse(localStorage.getItem('records')) || [];

    // 사이드바 토글 생성
    TOGGLE_NAMES.forEach(name => {
        const b = document.createElement('button');
        b.className = 'toggleBtn';
        b.dataset.toggle = name;
        b.type = 'button';
        b.textContent = name;
        sidebar.appendChild(b);
    });

    const renderGrid = (filterToggle = null) => {
        recordList.innerHTML = '';
        CANDY_NAMES.forEach(candy => {
            const item = document.createElement('div');
            item.className = 'recordItem';
            item.textContent = candy;
            
            const match = records.some(r => 
                r.drawn === candy && (!filterToggle || r.toggle === filterToggle)
            );
            
            if (match) item.classList.add('picked');
            recordList.appendChild(item);
        });
    }

    renderGrid();

    // 토글 클릭 이벤트
    sidebar.addEventListener('click', (e) => {
        const btn = e.target;
        if (!btn.classList.contains('toggleBtn')) return;
        
        const currentToggle = btn.dataset.toggle;
        
        // 이미 활성화된 버튼을 다시 클릭하면 필터 해제 (전체 보기)
        if (btn.classList.contains('active')) {
             Array.from(sidebar.querySelectorAll('.toggleBtn')).forEach(x => x.classList.remove('active'));
             renderGrid(null); // 필터 해제
             return;
        }

        // 모든 버튼 비활성화, 클릭된 버튼 활성화
        Array.from(sidebar.querySelectorAll('.toggleBtn')).forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        
        renderGrid(currentToggle);
    });

    // 초기화 버튼 이벤트
    if(clearBtn) {
        clearBtn.addEventListener('click', () => {
            const active = sidebar.querySelector('.toggleBtn.active');
            
            if (active) {
                const name = active.dataset.toggle;
                if (!confirm(`'${name}'의 기록을 삭제하시겠습니까?`)) return;
                records = records.filter(r => r.toggle !== name);
            } else {
                if (!confirm('모든 기록을 삭제하시겠습니까?')) return;
                records = [];
            }
            
            localStorage.setItem('records', JSON.stringify(records));
            const currentFilter = active ? active.dataset.toggle : null;
            renderGrid(currentFilter);
        });
    }

    // localStorage 변경 감지
    window.addEventListener('storage', (e) => {
        if (e.key === 'records') {
            records = JSON.parse(e.newValue || '[]');
            const active = sidebar.querySelector('.toggleBtn.active');
            renderGrid(active ? active.dataset.toggle : null);
        }
    });
};

// ======================================================
// 4. 페이지 로드 시 해당 페이지 로직 실행 (DOM 로드 완료 후 실행)
// ======================================================

const path = window.location.pathname;

document.addEventListener('DOMContentLoaded', () => {
    // draw.html 로직 실행
    if (path.includes('draw.html')) {
        drawPageSetup();
    } 
    // records.html 로직 실행
    else if (path.includes('records.html')) {
        recordsPageSetup();
    }
});