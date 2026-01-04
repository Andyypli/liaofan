// ==================== Data ====================
const chapters = [
    { id: 1, title: '第一篇：立命之学', content: `<p>余童年丧父，老母命弃举业学医，谓可以养生，可以济人，且习一艺以成名，尔后用不着依赖他人矣。</p><p>后余在慈云寺，遇一老者，修髯伟貌，飘飘若仙，余敬礼之。语余曰："子仕路中人也，明年即进学，何不读书？"</p><p>余告以故，并叩老者姓氏里居。曰："吾姓孔，云南人也。得邵子皇极数正传。"</p><p>自此以后，凡遇考校，其名数先后，皆不出孔公所悬定者。余因此益信进退有命，迟速有时，澹然无求矣。</p><p>一日，谒云谷禅师于栖霞山中，对坐一室，凡三昼夜不瞑目。云谷问曰："凡人所以不得作圣者，只为妄念相缠耳。汝坐三日，不见起一妄念，何也？"</p><p>余曰："吾为孔先生算定，荣辱死生，皆有定数，即要妄想，亦无可妄想。"</p><p>云谷笑曰："我待汝是豪杰，原来只是凡夫。人未能无心，终为阴阳所缚，安得无数？但惟凡人有数；极善之人，数固拘他不定；极恶之人，数亦拘他不定。"</p><p>云谷曰："命由我作，福自己求。诗书所称，的为明训。"</p>`, completed: false },
    { id: 2, title: '第二篇：改过之法', content: `<p>春秋诸大夫，见人言动，亿而谈其祸福，靡不验者，左国诸记可观也。</p><p>大都吉凶之兆，萌乎心而动乎四体，其过于厚者常获福，过于薄者常近祸，俗眼多翳，谓有未定而不可测者。</p><p>至诚合天，福之将至，观其善而必先知之矣；祸之将至，观其不善而必先知之矣。</p><p>今欲获福而远祸，未论行善，先须改过。</p><p>但改过者，第一，要发耻心。思古之圣贤，与我同为丈夫，彼何以百世可师？我何以一身瓦裂？耽染尘情，私行不义，谓人不知，傲然无愧，将日沦于禽兽而不自知矣；世之可羞可耻者，莫大乎此。</p><p>第二，要发畏心。天地在上，鬼神难欺，吾虽过在隐微，而天地鬼神，实鉴临之。重则降之百殃，轻则损其现福；吾何可以不惧？</p><p>第三，须发勇心。人不改过，多是因循退缩；吾须奋然振作，不用迟疑，不烦等待。</p>`, completed: false },
    { id: 3, title: '第三篇：积善之方', content: `<p>易曰："积善之家，必有余庆。"昔颜氏将以女妻叔梁纥，而历叙其祖宗积德之长，逆知其必有兴者。</p><p>孔子称舜之大孝，曰："宗庙飨之，子孙保之"，皆至论也。</p><p>试以往事征之：杨少师荣，建宁人。世以济渡为生，久雨溪涨，横流冲毁民居，溺死者顺流而下，他舟皆捞取货物，独少师曾祖及祖，惟救人，而货物一无所取，乡人嗤其愚。</p><p>逮少师父生，家渐裕，有神人化为道者，语之曰："汝祖父有阴德，子孙当贵显，宜葬某地。"遂依其所指而窆之，即今少师坟也。</p><p>何谓真假？昔有儒生数辈，谒中峰和尚，问曰："佛氏论善恶报应，如影随形。今某人善，而子孙不兴；某人恶，而家门隆盛：佛说无稽矣。"</p><p>中峰云："凡情未涤，正眼未开，认善为恶，指恶为善，往往有之。不憾己之是非颠倒，而反怨天之报应有差乎？"</p>`, completed: false },
    { id: 4, title: '第四篇：谦德之效', content: `<p>易曰："天道亏盈而益谦，地道变盈而流谦，鬼神害盈而福谦，人道恶盈而好谦。"</p><p>是故谦之一卦，六爻皆吉。书曰："满招损，谦受益。"予屡同诸公应试，每见寒士将达，必有一段谦光可掬。</p><p>辛未计偕，我嘉善同袍凡十人，惟丁敬宇宾，年最少，极其谦虚。予告费锦坡曰："此人必登第。"费曰："何以见之？"</p><p>予曰："惟谦受福。汝看十人中，有恂恂款款，不敢先人，如敬宇者乎？有恭敬顺承，小心谦畏，如敬宇者乎？人能如此，即天地鬼神，犹将佑之，岂有不发达之理？"</p><p>及开榜，丁果中式。</p><p>丁丑在京，与冯开之同处，见其虚己敛容，大变其幼年之习。李霁岩直谅益友，时面攻其非；开之平怀顺受，无一言相报。予告之曰："福有福始，祸有祸先，此心果谦，天必相之，兄今年决第矣。"已而果然。</p>`, completed: false }
];

const questions = [
    { id: 1, question: '《了凡四训》的作者是谁？', options: ['袁了凡', '朱熹', '王阳明', '曾国藩'], correct: 0, explanation: '《了凡四训》是明朝袁了凡（袁黄）所著的家训。' },
    { id: 2, question: '云谷禅师对袁了凡说"命由我作，福自己求"，这句话的含义是？', options: ['命运完全由天注定', '命运可以通过自己的努力改变', '只要求神拜佛就能改命', '命运无法改变'], correct: 1, explanation: '这句话强调了人可以通过自己的善行和努力来改变命运。' },
    { id: 3, question: '《了凡四训》共分为几篇？', options: ['三篇', '四篇', '五篇', '六篇'], correct: 1, explanation: '《了凡四训》共分为四篇：立命之学、改过之法、积善之方、谦德之效。' },
    { id: 4, question: '在"立命之学"中，孔先生为袁了凡算命，结果如何？', options: ['完全不准', '大部分准确', '偶尔准确', '全部应验'], correct: 3, explanation: '孔先生算的命运在袁了凡遇到云谷禅师之前都一一应验。' },
    { id: 5, question: '"积善之家，必有余庆"这句话出自哪里？', options: ['《论语》', '《易经》', '《孟子》', '《大学》'], correct: 1, explanation: '这句话出自《易经》，意思是积累善行的家庭，必定会有多余的福报传给后代。' }
];

const dailyWisdoms = [
    { text: '命由我作，福自己求。', explanation: '命运是由自己创造的，福报是由自己求来的。这句话强调了人的主观能动性，告诉我们不要被命运所束缚，要通过自己的努力去改变命运。' },
    { text: '积善之家，必有余庆。', explanation: '积累善行的家庭，必定会有多余的福报传给后代。这告诉我们行善积德不仅利己，更能福泽子孙。' },
    { text: '满招损，谦受益。', explanation: '骄傲自满会招来损害，谦虚谨慎能获得益处。为人处世应当保持谦逊的态度。' },
    { text: '人未能无心，终为阴阳所缚。', explanation: '人如果不能做到无心无念，就终究会被命运所束缚。这提醒我们要修心养性，超越命运的限制。' },
    { text: '极善之人，数固拘他不定。', explanation: '极其善良的人，命运的定数是拘束不了他的。这说明通过行善可以改变命运。' },
    { text: '改过者，第一要发耻心。', explanation: '要改正过错，首先要有羞耻心。知耻近乎勇，只有知道羞耻才能真正改过自新。' }
];

let studyPlans = [
    { id: 1, title: '阅读今日章节', desc: '第一篇：立命之学', completed: false },
    { id: 2, title: '完成趣味测试', desc: '检验学习成果', completed: false },
    { id: 3, title: '记录学习心得', desc: '与家人分享感悟', completed: false },
    { id: 4, title: '语音朗读练习', desc: '加深记忆理解', completed: false }
];

let familyMembers = [
    { id: 1, name: '爸爸', avatar: '👨', progress: 85, lastActive: '2026-01-04', completedChapters: 3, totalReadingTime: 120, favoriteQuote: '命由我作，福自己求', isCurrentUser: true },
    { id: 2, name: '妈妈', avatar: '👩', progress: 72, lastActive: '2026-01-03', completedChapters: 2, totalReadingTime: 95, favoriteQuote: '满招损，谦受益', isCurrentUser: false },
    { id: 3, name: '爷爷', avatar: '👴', progress: 95, lastActive: '2026-01-04', completedChapters: 4, totalReadingTime: 200, favoriteQuote: '积善之家，必有余庆', isCurrentUser: false }
];

let discussions = [
    { id: 1, author: '爷爷', avatar: '👴', content: '今天读了"立命之学"，深有感触。年轻时总觉得命运天定，现在明白了"命由我作"的道理。', timestamp: '2026-01-04 20:30', likes: 2, replies: [{ id: 11, author: '爸爸', avatar: '👨', content: '爷爷说得对，我们要积极改变自己的命运。', timestamp: '2026-01-04 20:35' }] },
    { id: 2, author: '妈妈', avatar: '👩', content: '《了凡四训》教导我们要谦虚，我觉得这在教育孩子方面很有启发。', timestamp: '2026-01-03 19:15', likes: 1, replies: [] }
];

const avatarOptions = ['👨', '👩', '👴', '👵', '👦', '👧', '👤', '👶'];

// ==================== State ====================
let currentPage = 'home';
let currentChapter = 0;
let currentFontSize = 'large';
let isSpeaking = false;
let isCollected = false;
let selectedAvatar = '👤';
let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let testHistory = [];

const fontSizes = { small: '16px', medium: '18px', large: '22px', xlarge: '26px' };

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    loadFromStorage();
    renderChapterTabs();
    renderReadingContent();
    renderDailyContent();
    renderStudyPlan();
    renderFamilyMembers();
    renderDiscussions();
    renderTestHistory();
    renderAvatarOptions();
    updateProgress();
    setTodayDate();
});

// ==================== Storage ====================
function loadFromStorage() {
    try {
        const saved = localStorage.getItem('liaofan_data');
        if (saved) {
            const data = JSON.parse(saved);
            if (data.chapters) chapters.forEach((c, i) => c.completed = data.chapters[i]?.completed || false);
            if (data.testHistory) testHistory = data.testHistory;
            if (data.familyMembers) familyMembers = data.familyMembers;
            if (data.discussions) discussions = data.discussions;
            if (data.fontSize) currentFontSize = data.fontSize;
            if (data.studyPlans) studyPlans.forEach((p, i) => p.completed = data.studyPlans[i]?.completed || false);
        }
    } catch (e) { console.log('Load error:', e); }
}

function saveToStorage() {
    try {
        const data = {
            chapters: chapters.map(c => ({ completed: c.completed })),
            testHistory, familyMembers, discussions,
            fontSize: currentFontSize,
            studyPlans: studyPlans.map(p => ({ completed: p.completed }))
        };
        localStorage.setItem('liaofan_data', JSON.stringify(data));
    } catch (e) { console.log('Save error:', e); }
}

// ==================== Navigation ====================
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    const tabMap = { home: 0, reading: 1, daily: 2, test: 3, family: 4, vip: -1 };
    if (tabMap[page] >= 0) document.querySelectorAll('.tab-item')[tabMap[page]].classList.add('active');
    currentPage = page;
    if (page === 'family') document.querySelector('.fab').style.display = 'flex';
    else if (document.querySelector('.fab')) document.querySelector('.fab').style.display = page === 'family' ? 'flex' : 'none';
}

// ==================== Reading ====================
function renderChapterTabs() {
    const container = document.getElementById('chapter-tabs');
    container.innerHTML = chapters.map((ch, i) => `
        <div class="chapter-tab ${i === currentChapter ? 'active' : ''}" onclick="selectChapter(${i})">
            ${ch.title}
            ${ch.completed ? '<i class="ri-check-line check"></i>' : ''}
        </div>
    `).join('');
}

function renderReadingContent() {
    const ch = chapters[currentChapter];
    document.getElementById('reading-content').innerHTML = `
        <div class="chapter-title">${ch.title}</div>
        <div class="chapter-text" style="font-size: ${fontSizes[currentFontSize]}">${ch.content}</div>
    `;
    document.getElementById('prev-btn').disabled = currentChapter === 0;
    document.getElementById('next-btn').disabled = currentChapter === chapters.length - 1;
    updateBookmarkBtn();
}

function selectChapter(index) {
    currentChapter = index;
    renderChapterTabs();
    renderReadingContent();
    stopSpeech();
}

function prevChapter() { if (currentChapter > 0) selectChapter(currentChapter - 1); }
function nextChapter() { if (currentChapter < chapters.length - 1) selectChapter(currentChapter + 1); }

function markComplete() {
    chapters[currentChapter].completed = true;
    renderChapterTabs();
    updateProgress();
    saveToStorage();
    showToast('已标记为完成！');
}

function updateBookmarkBtn() {
    const btn = document.getElementById('bookmark-btn');
    if (chapters[currentChapter].completed) {
        btn.classList.add('active');
        btn.querySelector('i').className = 'ri-bookmark-fill';
    } else {
        btn.classList.remove('active');
        btn.querySelector('i').className = 'ri-bookmark-line';
    }
}

function toggleBookmark() {
    chapters[currentChapter].completed = !chapters[currentChapter].completed;
    renderChapterTabs();
    updateBookmarkBtn();
    updateProgress();
    saveToStorage();
    showToast(chapters[currentChapter].completed ? '已添加书签' : '已移除书签');
}

// ==================== Speech ====================
function toggleSpeech() {
    if (isSpeaking) { stopSpeech(); }
    else { startSpeech(); }
}

function startSpeech() {
    if ('speechSynthesis' in window) {
        const text = chapters[currentChapter].content.replace(/<[^>]*>/g, '');
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = 0.8;
        utterance.onend = () => { isSpeaking = false; updateSpeechBtn(); };
        speechSynthesis.speak(utterance);
        isSpeaking = true;
        updateSpeechBtn();
    } else { showToast('您的浏览器不支持语音朗读'); }
}

function stopSpeech() {
    speechSynthesis.cancel();
    isSpeaking = false;
    updateSpeechBtn();
}

function updateSpeechBtn() {
    const btn = document.getElementById('speech-btn');
    if (isSpeaking) {
        btn.classList.add('active');
        btn.querySelector('i').className = 'ri-stop-fill';
        btn.querySelector('span').textContent = '停止';
    } else {
        btn.classList.remove('active');
        btn.querySelector('i').className = 'ri-volume-up-line';
        btn.querySelector('span').textContent = '朗读';
    }
}

// ==================== Font Settings ====================
function showFontSettings() { document.getElementById('font-modal').classList.add('active'); }
function closeFontSettings() { document.getElementById('font-modal').classList.remove('active'); }

function setFontSize(size) {
    currentFontSize = size;
    document.querySelectorAll('.font-option').forEach(o => o.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('font-preview').style.fontSize = fontSizes[size];
    renderReadingContent();
    saveToStorage();
}

// ==================== Daily ====================
function renderDailyContent() {
    const dayIndex = new Date().getDate() % dailyWisdoms.length;
    const wisdom = dailyWisdoms[dayIndex];
    document.getElementById('daily-wisdom').textContent = wisdom.text;
    document.getElementById('daily-explanation').innerHTML = `<strong>释义：</strong>${wisdom.explanation}`;
    document.getElementById('daily-quote-text').textContent = wisdom.text;
}

function setTodayDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    document.getElementById('today-date').textContent = now.toLocaleDateString('zh-CN', options);
}

function renderStudyPlan() {
    const container = document.getElementById('study-plan');
    container.innerHTML = studyPlans.map((plan, i) => `
        <div class="plan-item ${plan.completed ? 'completed' : ''}" onclick="togglePlan(${i})">
            <div class="plan-checkbox">${plan.completed ? '<i class="ri-check-line"></i>' : ''}</div>
            <div class="plan-content">
                <div class="plan-title">${plan.title}</div>
                <div class="plan-desc">${plan.desc}</div>
            </div>
        </div>
    `).join('');
}

function togglePlan(index) {
    studyPlans[index].completed = !studyPlans[index].completed;
    renderStudyPlan();
    saveToStorage();
}

function toggleCollect() {
    isCollected = !isCollected;
    const btn = document.getElementById('collect-btn');
    if (isCollected) {
        btn.classList.add('collected');
        btn.innerHTML = '<i class="ri-heart-fill"></i> 已收藏';
    } else {
        btn.classList.remove('collected');
        btn.innerHTML = '<i class="ri-heart-line"></i> 收藏';
    }
    showToast(isCollected ? '已收藏' : '已取消收藏');
}

function shareDaily() { showToast('分享功能开发中...'); }

// ==================== Test ====================
function startTest() {
    currentQuestion = 0;
    selectedAnswer = null;
    score = 0;
    document.getElementById('test-intro').style.display = 'none';
    document.getElementById('test-questions').style.display = 'block';
    document.getElementById('test-result').style.display = 'none';
    document.getElementById('total-q').textContent = questions.length;
    renderQuestion();
}

function renderQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('current-q').textContent = currentQuestion + 1;
    document.getElementById('test-progress-fill').style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
    document.getElementById('question-text').textContent = q.question;
    document.getElementById('options-container').innerHTML = q.options.map((opt, i) => `
        <div class="option-btn" onclick="selectOption(${i})">
            <div class="option-indicator">${String.fromCharCode(65 + i)}</div>
            <div class="option-text">${opt}</div>
        </div>
    `).join('');
    document.getElementById('next-q-btn').innerHTML = currentQuestion === questions.length - 1 ? '完成测试 <i class="ri-check-line"></i>' : '下一题 <i class="ri-arrow-right-line"></i>';
    selectedAnswer = null;
}

function selectOption(index) {
    selectedAnswer = index;
    document.querySelectorAll('.option-btn').forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === index) btn.classList.add('selected');
    });
}

function nextQuestion() {
    if (selectedAnswer === null) { showToast('请选择一个答案'); return; }
    if (selectedAnswer === questions[currentQuestion].correct) score++;
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else { showResult(); }
}

function showResult() {
    document.getElementById('test-questions').style.display = 'none';
    document.getElementById('test-result').style.display = 'block';
    const percentage = Math.round(score / questions.length * 100);
    document.getElementById('result-score').textContent = score;
    document.getElementById('result-total').textContent = questions.length;
    document.getElementById('result-percentage').textContent = percentage + '%';
    let message, iconClass;
    if (percentage >= 90) { message = '优秀！您对《了凡四训》有很深的理解！'; iconClass = 'excellent'; }
    else if (percentage >= 70) { message = '良好！继续加油，多读几遍会更好！'; iconClass = 'good'; }
    else if (percentage >= 60) { message = '及格！建议再仔细阅读一下原文。'; iconClass = 'pass'; }
    else { message = '需要努力！建议重新阅读《了凡四训》。'; iconClass = 'fail'; }
    document.getElementById('result-message').textContent = message;
    document.getElementById('result-icon').className = 'result-icon ' + iconClass;
    testHistory.unshift({ date: new Date().toISOString(), score, total: questions.length, percentage });
    if (testHistory.length > 10) testHistory = testHistory.slice(0, 10);
    saveToStorage();
    renderTestHistory();
}

function resetTest() {
    document.getElementById('test-intro').style.display = 'block';
    document.getElementById('test-questions').style.display = 'none';
    document.getElementById('test-result').style.display = 'none';
}

function renderTestHistory() {
    const container = document.getElementById('history-list');
    if (testHistory.length === 0) {
        container.innerHTML = '<p style="color: var(--text-light); text-align: center;">暂无测试记录</p>';
        return;
    }
    container.innerHTML = testHistory.slice(0, 5).map(h => {
        let badge = 'fail';
        if (h.percentage >= 90) badge = 'excellent';
        else if (h.percentage >= 70) badge = 'good';
        else if (h.percentage >= 60) badge = 'pass';
        return `
            <div class="history-item">
                <div><div class="history-date">${new Date(h.date).toLocaleDateString('zh-CN')}</div><div class="history-score">${h.score}/${h.total} (${h.percentage}%)</div></div>
                <span class="history-badge ${badge}">${badge === 'excellent' ? '优秀' : badge === 'good' ? '良好' : badge === 'pass' ? '及格' : '需努力'}</span>
            </div>
        `;
    }).join('');
}

// ==================== Family ====================
function renderFamilyMembers() {
    const container = document.getElementById('family-members');
    container.innerHTML = familyMembers.map(m => `
        <div class="card member-card">
            <div class="member-header">
                <div class="member-avatar">${m.avatar}</div>
                <div class="member-info">
                    <div class="member-name-row">
                        <span class="member-name">${m.name}</span>
                        ${m.isCurrentUser ? '<span class="member-badge">我</span>' : ''}
                    </div>
                    <div class="member-last-active">最后活跃: ${new Date(m.lastActive).toLocaleDateString('zh-CN')}</div>
                </div>
            </div>
            <div class="member-stats">
                <div class="member-stat"><div class="member-stat-value">${m.progress}%</div><div class="member-stat-label">学习进度</div></div>
                <div class="member-stat"><div class="member-stat-value">${m.completedChapters}</div><div class="member-stat-label">完成章节</div></div>
                <div class="member-stat"><div class="member-stat-value">${m.totalReadingTime}</div><div class="member-stat-label">阅读时长(分)</div></div>
            </div>
            ${m.favoriteQuote ? `<div class="member-quote"><i class="ri-double-quotes-l" style="color: var(--primary);"></i><span class="member-quote-text">${m.favoriteQuote}</span></div>` : ''}
        </div>
    `).join('');
    updateFamilyStats();
}

function updateFamilyStats() {
    document.getElementById('family-count').textContent = familyMembers.length;
    const avgProgress = Math.round(familyMembers.reduce((sum, m) => sum + m.progress, 0) / familyMembers.length);
    document.getElementById('family-avg-progress').textContent = avgProgress + '%';
    const totalTime = familyMembers.reduce((sum, m) => sum + m.totalReadingTime, 0);
    document.getElementById('family-total-time').textContent = totalTime;
}

function renderDiscussions() {
    const container = document.getElementById('family-discussions');
    container.innerHTML = discussions.map(d => `
        <div class="card discussion-card">
            <div class="discussion-header">
                <div class="discussion-avatar">${d.avatar}</div>
                <div><div class="discussion-author">${d.author}</div><div class="discussion-time">${d.timestamp}</div></div>
            </div>
            <div class="discussion-text">${d.content}</div>
            <div class="discussion-actions">
                <button class="discussion-action" onclick="likeDiscussion(${d.id})"><i class="ri-thumb-up-line"></i> ${d.likes}</button>
                <button class="discussion-action"><i class="ri-chat-1-line"></i> ${d.replies.length}</button>
            </div>
            ${d.replies.length > 0 ? `
                <div class="discussion-replies">
                    ${d.replies.map(r => `
                        <div class="reply-item">
                            <div class="reply-avatar">${r.avatar}</div>
                            <div class="reply-content">
                                <div class="reply-author">${r.author}</div>
                                <div class="reply-text">${r.content}</div>
                                <div class="reply-time">${r.timestamp}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');
}

function likeDiscussion(id) {
    const d = discussions.find(x => x.id === id);
    if (d) { d.likes++; renderDiscussions(); saveToStorage(); }
}

function renderAvatarOptions() {
    document.getElementById('avatar-options').innerHTML = avatarOptions.map(a => `
        <button class="avatar-option ${a === selectedAvatar ? 'selected' : ''}" onclick="selectAvatar('${a}')">${a}</button>
    `).join('');
}

function selectAvatar(avatar) {
    selectedAvatar = avatar;
    renderAvatarOptions();
}

function showAddMember() { document.getElementById('member-modal').classList.add('active'); }
function closeAddMember() { document.getElementById('member-modal').classList.remove('active'); document.getElementById('member-name').value = ''; }

function addMember() {
    const name = document.getElementById('member-name').value.trim();
    if (!name) { showToast('请输入姓名'); return; }
    familyMembers.push({
        id: Date.now(), name, avatar: selectedAvatar, progress: 0,
        lastActive: new Date().toISOString().split('T')[0],
        completedChapters: 0, totalReadingTime: 0, favoriteQuote: '', isCurrentUser: false
    });
    renderFamilyMembers();
    saveToStorage();
    closeAddMember();
    showToast('添加成功！');
}

function showNewDiscussion() { document.getElementById('discussion-modal').classList.add('active'); }
function closeNewDiscussion() { document.getElementById('discussion-modal').classList.remove('active'); document.getElementById('discussion-content').value = ''; }

function addDiscussion() {
    const content = document.getElementById('discussion-content').value.trim();
    if (!content) { showToast('请输入讨论内容'); return; }
    const currentUser = familyMembers.find(m => m.isCurrentUser);
    discussions.unshift({
        id: Date.now(), author: currentUser?.name || '我', avatar: currentUser?.avatar || '👤',
        content, timestamp: new Date().toLocaleString('zh-CN'), likes: 0, replies: []
    });
    renderDiscussions();
    saveToStorage();
    closeNewDiscussion();
    showToast('发布成功！');
}

// ==================== Settings ====================
function showSettings() { document.getElementById('settings-modal').classList.add('active'); }
function closeSettings() { document.getElementById('settings-modal').classList.remove('active'); }

function toggleNotification() {
    const toggle = document.getElementById('notification-toggle');
    if (toggle.classList.contains('ri-toggle-line')) {
        toggle.className = 'ri-toggle-fill settings-item-arrow';
        toggle.style.color = 'var(--success)';
        showToast('已开启每日提醒');
    } else {
        toggle.className = 'ri-toggle-line settings-item-arrow';
        toggle.style.color = 'var(--primary)';
        showToast('已关闭每日提醒');
    }
}

// ==================== VIP ====================
function selectPricing(el, type) {
    document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
}

function subscribe() { showToast('支付功能开发中...'); }

// ==================== Utils ====================
function updateProgress() {
    const completed = chapters.filter(c => c.completed).length;
    const percent = Math.round(completed / chapters.length * 100);
    document.getElementById('progress-fill').style.width = percent + '%';
    document.getElementById('progress-percent').textContent = percent;
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}
