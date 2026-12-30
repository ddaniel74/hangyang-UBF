(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // 기본 텍스트 바인딩
  document.title = `${data.churchName} — ${data.heroTitleLine1} ${data.heroTitleLine2}`;
  setText('topBarSubtitle', `${data.churchName} · ${data.churchSubtitle}`);
  setText('logoTitle', data.churchName);
  setText('footerBrandTitle', data.churchName);
  setText('heroBadgeText', data.badgeText);
  setText('heroTitleLine1', data.heroTitleLine1);
  setText('heroTitleLine2', data.heroTitleLine2);

  const heroDescEl = document.getElementById('heroDesc');
  if (heroDescEl) {
    heroDescEl.innerHTML = data.heroDesc
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br class="hidden sm:inline">');
  }

  // 예배 안내 렌더링
  const worshipGrid = document.getElementById('worshipGrid');
  if (worshipGrid) {
    worshipGrid.innerHTML = data.worshipSchedules.map(s => `
      <div class="py-5 sm:py-5 sm:px-5 text-center">
        <div class="text-sm font-semibold text-[#1D2475] mb-1">${s.name}</div>
        <div class="text-lg font-bold text-[#1C1F2E]">${s.time}</div>
        <div class="text-xs text-[#676D7E] mt-1">${s.place}</div>
      </div>
    `).join('');
  }

  // 소식 리스트 렌더링
  const newsListEl = document.getElementById('newsList');
  if (newsListEl) {
    newsListEl.innerHTML = data.newsItems.map(item => `
      <button type="button" data-news-id="${item.id}" class="news-item-btn w-full py-3.5 flex items-center gap-3 text-left hover:bg-[#F4F6FA] px-2 -mx-2 rounded-lg transition-colors group">
        <span class="text-xs font-medium text-[#676D7E] tabular-nums w-12 shrink-0">${item.date}</span>
        <span class="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-[#EEF0F8] text-[#1D2475] shrink-0">${item.tag}</span>
        <span class="text-sm text-[#1C1F2E] group-hover:text-[#1D2475] transition-colors truncate flex-1">${item.title}</span>
        <i data-lucide="chevron-right" class="w-4 h-4 text-[#A4ABA7] group-hover:text-[#1D2475] shrink-0"></i>
      </button>
    `).join('');
  }

  // 주보 바인딩
  setText('bulletinCardTitle', `이번 주 주보 보기 (${data.bulletin.dateTitle})`);
  setText('bulletinCardSubtitle', data.bulletin.subtitle);
  setText('bulletinModalTitle', data.bulletin.dateTitle);
  setText('bulletinNoticeText', data.bulletin.notice);

  const bulletinOrderList = document.getElementById('bulletinOrderList');
  if (bulletinOrderList) {
    bulletinOrderList.innerHTML = data.bulletin.order.map(row => `
      <li class="flex justify-between gap-2"><span>${row.item}</span><span class="text-[#676D7E]">${row.who}</span></li>
    `).join('');
  }

  const bulletinPdfArea = document.getElementById('bulletinPdfArea');
  if (bulletinPdfArea) {
    if (data.bulletin.pdfPath) {
      bulletinPdfArea.innerHTML = `
        <a href="${data.bulletin.pdfPath}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D2475] text-white text-sm font-medium hover:bg-[#141954] transition-colors">
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>주보 PDF 열기</span>
        </a>`;
    } else {
      bulletinPdfArea.innerHTML = `<p class="text-xs text-[#676D7E]">bulletins 폴더에 PDF 파일을 넣고 site-data.js의 pdfPath를 입력하면 다운로드 버튼이 표시됩니다.</p>`;
    }
  }

  // 공동체 카드 렌더링
  const communityGrid = document.getElementById('communityGrid');
  if (communityGrid) {
    communityGrid.innerHTML = data.communities.map(c => `
      <button type="button" data-community-id="${c.id}" class="community-card bg-white/80 backdrop-blur-[2px] rounded-2xl border border-[#DFE3EC]/90 overflow-hidden text-left hover:border-[#1D2475] hover:shadow-md transition-all group flex flex-col">
        <div class="aspect-[4/3] overflow-hidden bg-[#E5E8F0]">
          <img src="${c.image}" alt="${c.title}" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300">
        </div>
        <div class="p-5 sm:p-6 flex-1 flex flex-col">
          <span class="text-xs font-medium text-[#1D2475] mb-1.5">${c.badge}</span>
          <h3 class="text-lg font-bold text-[#1C1F2E] mb-2">${c.title}</h3>
          <p class="text-sm text-[#585D6E] leading-relaxed mb-4 flex-1">${c.shortDesc}</p>
          <span class="inline-flex items-center gap-1 text-sm font-medium text-[#1D2475]">
            <span>자세히 보기</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </span>
        </div>
      </button>
    `).join('');
  }

  // 오시는 길 렌더링
  setText('locationHeadline', data.location.headline);
  setText('locationSubline', data.location.subline);
  setText('locationFullAddress', data.location.fullAddress);
  setText('locationParking', data.location.parking);
  setText('locationContact', data.location.contact);

  const subwayList = document.getElementById('subwayList');
  if (subwayList) {
    subwayList.innerHTML = data.location.subways.map(sub => `
      <div class="flex items-center justify-between bg-white rounded-lg border border-[#DFE3EC] px-4 py-3 gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="px-2 py-0.5 rounded-full text-xs font-bold shrink-0" style="background-color:${sub.color};color:${sub.textColor};">${sub.line}</span>
          <span class="font-semibold text-sm text-[#1C1F2E] truncate">${sub.station}</span>
        </div>
        <span class="text-xs text-[#585D6E] shrink-0">${sub.note}</span>
      </div>
    `).join('');
  }

  const mapLinkArea = document.getElementById('mapLinkArea');
  if (mapLinkArea) {
    if (data.links.kakaoMapUrl) {
      mapLinkArea.innerHTML = `
        <a href="${data.links.kakaoMapUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D2475] hover:underline">
          <span>카카오맵으로 길찾기</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>`;
    } else {
      mapLinkArea.innerHTML = `<p class="text-xs text-[#676D7E]">site-data.js의 kakaoMapUrl에 지도 링크를 넣으면 길찾기 버튼이 활성화됩니다.</p>`;
    }
  }

  // 푸터 바인딩
  setText('footerNote', data.footerNote);
  setText('footerCopyright', data.copyright);

  // 토스트
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
  }

  // 모달 제어
  function openModal(id) {
    if (id === 'dailyBreadModal' && data.links.dailyBreadUrl) {
      window.open(data.links.dailyBreadUrl, '_blank', 'noopener');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu) mobileMenu.classList.add('hidden');
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // 소식 상세 클릭
  if (newsListEl) {
    newsListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.news-item-btn');
      if (!btn) return;
      const item = data.newsItems.find(n => n.id === btn.getAttribute('data-news-id'));
      if (!item) return;
      setText('detailBadge', `${item.tag} · ${item.date}`);
      setText('detailTitle', item.title);
      setText('detailBody', item.body);
      setText('detailMeta', item.meta);
      openModal('detailModal');
    });
  }

  // 공동체 카드 상세 클릭
  if (communityGrid) {
    communityGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.community-card');
      if (!card) return;
      const item = data.communities.find(c => c.id === card.getAttribute('data-community-id'));
      if (!item) return;
      setText('detailBadge', item.badge);
      setText('detailTitle', item.title);
      setText('detailBody', item.fullDesc);
      setText('detailMeta', item.meta);
      openModal('detailModal');
    });
  }

  // 모바일 메뉴
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // 주소 복사
  const copyBtn = document.getElementById('copyAddressBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const addr = data.location.fullAddress;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr)
          .then(() => showToast('주소가 복사되었습니다.'))
          .catch(() => fallbackCopy(addr));
      } else {
        fallbackCopy(addr);
      }
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('주소가 복사되었습니다.');
    } catch (err) {
      showToast('복사에 실패했습니다. 직접 선택해 주세요.');
    }
    document.body.removeChild(ta);
  }

  // 새가족 방문 안내 폼 (Formspree 연동 시 실제 전송, 미연동 시 체험 안내)
  const visitorForm = document.getElementById('visitorForm');
  if (visitorForm) {
    visitorForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('visitorName').value.trim();
      const contact = document.getElementById('visitorContact').value.trim();
      const time = document.getElementById('visitorTime').value;
      const message = document.getElementById('visitorMessage').value.trim();
      const box = document.getElementById('visitorSuccess');

      if (data.links.formEndpoint) {
        try {
          const res = await fetch(data.links.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ name, contact, time, message })
          });
          if (res.ok) {
            box.textContent = `${name}님, 방문 안내 요청이 정상적으로 접수되었습니다. [${time}] 일정으로 연락드리겠습니다.`;
            box.classList.remove('hidden');
            e.target.reset();
            return;
          }
        } catch (err) {
          // fallback message below
        }
        box.textContent = '전송 중 문제가 발생했습니다. 잠시 후 다시 시도하거나 교회 연락처로 문의해 주세요.';
        box.classList.remove('hidden');
        return;
      }

      box.textContent = `${name}님, 신청 폼 화면 확인이 완료되었습니다. 실제 메일/알림으로 받으시려면 site-data.js의 formEndpoint에 Formspree 주소를 입력해 주세요.`;
      box.classList.remove('hidden');
      e.target.reset();
    });
  }


  // ================================
  // Q&A 게시판 + Supabase 무료 DB + 관리자 답변
  // ================================
  const sbCfg = data.supabase || {};
  const hasSupabase = Boolean(sbCfg.url && sbCfg.anonKey && window.supabase);
  const sbClient = hasSupabase ? window.supabase.createClient(sbCfg.url, sbCfg.anonKey) : null;

  const LOCAL_KEY = 'hanyang_ubf_qna_preview';
  const defaultPreviewPosts = [
    {
      id: 1,
      category: '새가족',
      author_name: '방문자',
      title: '처음 방문하려고 하는데 미리 신청해야 하나요?',
      content: '예배 시간 맞춰 편하게 가도 괜찮을지 궁금합니다.',
      is_private: false,
      admin_reply: '별도 신청 없이 편하게 오셔도 됩니다! 미리 연락 주시면 안내해 드리겠습니다.',
      replied_at: '2026-12-27T02:00:00Z',
      created_at: '2026-12-26T10:30:00Z'
    },
    {
      id: 2,
      category: '예배·모임',
      author_name: '익명',
      title: '비밀글 예시입니다 (DB 연결 시 관리자만 열람)',
      content: '실제 Supabase 연결 후 비밀글은 일반 방문자에게 가려지고 관리자 로그인 시에만 보입니다.',
      is_private: true,
      admin_reply: null,
      replied_at: null,
      created_at: '2026-12-28T05:10:00Z'
    }
  ];

  let qnaPosts = [];
  let isAdmin = false;
  let currentPostId = null;

  const qnaStatusBadge = document.getElementById('qnaStatusBadge');
  const qnaAdminBtn = document.getElementById('qnaAdminBtn');
  const qnaLogoutBtn = document.getElementById('qnaLogoutBtn');
  const qnaListEl = document.getElementById('qnaList');
  const qnaEmptyEl = document.getElementById('qnaEmpty');

  function formatDateShort(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadLocalPosts() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [...defaultPreviewPosts];
  }

  function saveLocalPosts(posts) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(posts));
    } catch (e) {}
  }

  function updateAdminUI() {
    if (qnaStatusBadge) {
      if (!hasSupabase) {
        qnaStatusBadge.textContent = isAdmin ? '미리보기 · 관리자 모드' : 'DB 연결 전 미리보기';
      } else {
        qnaStatusBadge.textContent = isAdmin ? '관리자 로그인됨' : '실시간 게시판';
      }
    }
    if (qnaAdminBtn && qnaLogoutBtn) {
      qnaAdminBtn.classList.toggle('hidden', isAdmin);
      qnaLogoutBtn.classList.toggle('hidden', !isAdmin);
    }
  }

  async function fetchQnaPosts() {
    if (hasSupabase && sbClient) {
      try {
        let res;
        if (isAdmin) {
          res = await sbClient
            .from('qna_posts')
            .select('*')
            .order('created_at', { ascending: false });
        } else {
          res = await sbClient.rpc('list_qna_public');
        }
        if (res.error) throw res.error;
        qnaPosts = res.data || [];
      } catch (err) {
        showToast('게시판 목록을 불러오지 못했습니다.');
        qnaPosts = [];
      }
    } else {
      qnaPosts = loadLocalPosts();
    }
    renderQnaList();
  }

  function renderQnaList() {
    if (!qnaListEl || !qnaEmptyEl) return;
    if (!qnaPosts.length) {
      qnaListEl.innerHTML = '';
      qnaEmptyEl.classList.remove('hidden');
      return;
    }
    qnaEmptyEl.classList.add('hidden');

    qnaListEl.innerHTML = qnaPosts.map(post => {
      const answered = Boolean(post.admin_reply);
      const badgeClass = answered
        ? 'bg-[#EEF0F8] text-[#1D2475]'
        : 'bg-[#F3F4F6] text-[#585D6E]';
      const statusText = answered ? '답변 완료' : '답변 대기';
      const isHiddenFromVisitor = post.is_private && !isAdmin;
      const displayTitle = isHiddenFromVisitor ? '비밀글입니다.' : post.title;
      const displayAuthor = isHiddenFromVisitor ? '익명' : post.author_name;
      const lockIcon = post.is_private ? '<i data-lucide="lock" class="w-3.5 h-3.5 text-[#676D7E] shrink-0"></i>' : '';

      return `
        <button type="button" data-qna-id="${post.id}" class="qna-row-btn w-full py-3.5 px-2 -mx-2 rounded-lg hover:bg-[#F4F6FA] transition-colors flex items-center gap-3 text-left">
          <span class="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-[#F1F3F8] text-[#34384A] shrink-0">${escapeHtml(post.category)}</span>
          <span class="flex items-center gap-1.5 min-w-0 flex-1">
            ${lockIcon}
            <span class="text-sm font-medium text-[#1C1F2E] truncate">${escapeHtml(displayTitle)}</span>
          </span>
          <span class="hidden md:inline-block text-xs text-[#676D7E] shrink-0">${escapeHtml(displayAuthor)}</span>
          <span class="text-xs text-[#8A8F9E] tabular-nums hidden sm:inline-block shrink-0">${formatDateShort(post.created_at)}</span>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 ${badgeClass}">${statusText}</span>
        </button>`;
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // 글 상세 열기
  if (qnaListEl) {
    qnaListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.qna-row-btn');
      if (!btn) return;
      const id = Number(btn.getAttribute('data-qna-id'));
      const post = qnaPosts.find(p => Number(p.id) === id);
      if (!post) return;
      currentPostId = post.id;

      const isHidden = post.is_private && !isAdmin;
      setText('qnaViewCategory', post.category + (post.is_private ? ' · 비밀글' : ''));
      const stEl = document.getElementById('qnaViewStatus');
      if (stEl) {
        const answered = Boolean(post.admin_reply);
        stEl.textContent = answered ? '답변 완료' : '답변 대기';
        stEl.className = answered
          ? 'text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EEF0F8] text-[#1D2475]'
          : 'text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F3F4F6] text-[#585D6E]';
      }
      setText('qnaViewTitle', isHidden ? '비밀글입니다.' : post.title);
      setText('qnaViewMeta', `${isHidden ? '익명' : post.author_name} · ${formatDateShort(post.created_at)}`);
      setText('qnaViewContent', isHidden ? '작성자와 관리자만 확인할 수 있는 글입니다.' : post.content);

      const replyBox = document.getElementById('qnaReplyBox');
      if (replyBox) {
        if (post.admin_reply && !isHidden) {
          replyBox.classList.remove('hidden');
          setText('qnaReplyText', post.admin_reply);
          setText('qnaReplyDate', formatDateShort(post.replied_at));
        } else {
          replyBox.classList.add('hidden');
        }
      }

      const adminControls = document.getElementById('qnaAdminControls');
      const replyInput = document.getElementById('qnaReplyInput');
      if (adminControls && replyInput) {
        adminControls.classList.toggle('hidden', !isAdmin);
        replyInput.value = post.admin_reply || '';
      }

      openModal('qnaViewModal');
    });
  }

  // 글 등록
  const qnaWriteForm = document.getElementById('qnaWriteForm');
  if (qnaWriteForm) {
    qnaWriteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        category: document.getElementById('qnaCategory').value,
        author_name: document.getElementById('qnaAuthor').value.trim(),
        title: document.getElementById('qnaTitleInput').value.trim(),
        content: document.getElementById('qnaContentInput').value.trim(),
        is_private: document.getElementById('qnaPrivateInput').checked
      };
      if (!payload.author_name || !payload.title || !payload.content) return;

      if (hasSupabase && sbClient) {
        const { error } = await sbClient.from('qna_posts').insert([payload]);
        if (error) {
          showToast('등록 중 오류가 발생했습니다. 다시 시도해 주세요.');
          return;
        }
      } else {
        const local = loadLocalPosts();
        const nextId = local.length ? Math.max(...local.map(p => Number(p.id) || 0)) + 1 : 1;
        local.unshift({
          id: nextId,
          ...payload,
          admin_reply: null,
          replied_at: null,
          created_at: new Date().toISOString()
        });
        saveLocalPosts(local);
      }

      qnaWriteForm.reset();
      closeAllModals();
      await fetchQnaPosts();
      showToast(hasSupabase ? '질문이 등록되었습니다.' : '미리보기 게시판에 글이 등록되었습니다.');
    });
  }

  // 관리자 로그인 버튼
  if (qnaAdminBtn) {
    qnaAdminBtn.addEventListener('click', () => {
      const hint = document.getElementById('adminLoginHint');
      const errEl = document.getElementById('adminLoginError');
      if (errEl) errEl.classList.add('hidden');
      if (hint) {
        hint.textContent = hasSupabase
          ? 'Supabase에 등록한 관리자 이메일과 비밀번호로 로그인하면 비밀글 열람 및 답변 작성이 가능합니다.'
          : '현재 DB 연결 전 미리보기 상태입니다. 아무 이메일·비밀번호나 입력하시면 관리자 답변 화면을 먼저 체험해 보실 수 있습니다.';
      }
      openModal('adminLoginModal');
    });
  }

  // 관리자 로그인 제출
  const adminLoginForm = document.getElementById('adminLoginForm');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('adminEmail').value.trim();
      const password = document.getElementById('adminPassword').value;
      const errEl = document.getElementById('adminLoginError');

      if (hasSupabase && sbClient) {
        const { error } = await sbClient.auth.signInWithPassword({ email, password });
        if (error) {
          if (errEl) {
            errEl.textContent = '이메일 또는 비밀번호가 올바르지 않습니다.';
            errEl.classList.remove('hidden');
          }
          return;
        }
        isAdmin = true;
      } else {
        isAdmin = true;
      }

      adminLoginForm.reset();
      if (errEl) errEl.classList.add('hidden');
      closeAllModals();
      updateAdminUI();
      await fetchQnaPosts();
      showToast('관리자 모드로 로그인했습니다.');
    });
  }

  // 로그아웃
  if (qnaLogoutBtn) {
    qnaLogoutBtn.addEventListener('click', async () => {
      if (hasSupabase && sbClient) {
        await sbClient.auth.signOut();
      }
      isAdmin = false;
      updateAdminUI();
      await fetchQnaPosts();
      showToast('로그아웃되었습니다.');
    });
  }

  // 관리자 답변 저장
  const qnaSaveReplyBtn = document.getElementById('qnaSaveReplyBtn');
  if (qnaSaveReplyBtn) {
    qnaSaveReplyBtn.addEventListener('click', async () => {
      if (!isAdmin || currentPostId == null) return;
      const reply = document.getElementById('qnaReplyInput').value.trim();
      const nowIso = new Date().toISOString();

      if (hasSupabase && sbClient) {
        const { error } = await sbClient
          .from('qna_posts')
          .update({ admin_reply: reply || null, replied_at: reply ? nowIso : null })
          .eq('id', currentPostId);
        if (error) {
          showToast('답변 저장 중 오류가 발생했습니다.');
          return;
        }
      } else {
        const local = loadLocalPosts().map(p =>
          Number(p.id) === Number(currentPostId)
            ? { ...p, admin_reply: reply || null, replied_at: reply ? nowIso : null }
            : p
        );
        saveLocalPosts(local);
      }

      closeAllModals();
      await fetchQnaPosts();
      showToast('관리자 답변이 저장되었습니다.');
    });
  }

  // 관리자 글 삭제
  const qnaDeleteBtn = document.getElementById('qnaDeleteBtn');
  if (qnaDeleteBtn) {
    qnaDeleteBtn.addEventListener('click', async () => {
      if (!isAdmin || currentPostId == null) return;
      if (hasSupabase && sbClient) {
        const { error } = await sbClient.from('qna_posts').delete().eq('id', currentPostId);
        if (error) {
          showToast('삭제 중 오류가 발생했습니다.');
          return;
        }
      } else {
        const local = loadLocalPosts().filter(p => Number(p.id) !== Number(currentPostId));
        saveLocalPosts(local);
      }

      closeAllModals();
      await fetchQnaPosts();
      showToast('글이 삭제되었습니다.');
    });
  }

  // 초기 세션 확인 및 게시판 로드
  (async function initQna() {
    if (hasSupabase && sbClient) {
      const { data: sessionData } = await sbClient.auth.getSession();
      isAdmin = Boolean(sessionData && sessionData.session);
    }
    updateAdminUI();
    await fetchQnaPosts();
  })();


    // 사진 2초 자동 전환 + 점 눌러서 보기
  const heroSlides = document.querySelectorAll('.hero-slide');
  const frame = document.querySelector('.gallery-frame');
  if (heroSlides.length > 1 && frame) {
    let heroIdx = 0;
    const dots = document.createElement('div');
    dots.className = 'gallery-dots';

    const show = (next) => {
      heroIdx = next;
      heroSlides.forEach((slide, n) => {
        slide.classList.toggle('opacity-100', n === next);
        slide.classList.toggle('opacity-0', n !== next);
        dots.children[n].classList.toggle('active', n === next);
      });
    };
    const start = () => {
      clearInterval(window.__heroSlideTimer);
      window.__heroSlideTimer = setInterval(() => show((heroIdx + 1) % heroSlides.length), 2000);
    };

    heroSlides.forEach((_, n) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `${n + 1}번째 사진 보기`);
      dot.addEventListener('click', () => { show(n); start(); });
      dots.appendChild(dot);
    });
    frame.appendChild(dots);
    show(0);
    start();
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
})();
