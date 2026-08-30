/* ============================================================
   Alongside — prototype interactivity
   Pure UI behaviour only: no network calls, no persistence.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile sidebar toggle (all pages) ---------- */
  const sidebar = document.getElementById('sidebar');
  const sidebarOpenBtn = document.getElementById('sidebar-open');
  const sidebarCloseBtn = document.getElementById('sidebar-close');
  const sidebarScrim = document.getElementById('sidebar-scrim');

  const openSidebar = () => {
    if (!sidebar) return;
    sidebar.classList.remove('-translate-x-full');
    sidebarScrim?.classList.remove('is-hidden');
  };
  const closeSidebar = () => {
    if (!sidebar) return;
    sidebar.classList.add('-translate-x-full');
    sidebarScrim?.classList.add('is-hidden');
  };
  sidebarOpenBtn?.addEventListener('click', openSidebar);
  sidebarCloseBtn?.addEventListener('click', closeSidebar);
  sidebarScrim?.addEventListener('click', closeSidebar);

  /* ---------- Discovery Dashboard: segmented "All / Live now" ---------- */
  const segmentButtons = document.querySelectorAll('[data-segment]');
  const mentorCards = document.querySelectorAll('[data-live]');
  segmentButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      segmentButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const mode = btn.dataset.segment;
      mentorCards.forEach((card) => {
        if (mode === 'live') {
          card.classList.toggle('is-hidden', card.dataset.live !== 'true');
        } else {
          card.classList.remove('is-hidden');
        }
      });
      applySkillFilter();
    });
  });

  /* ---------- Discovery Dashboard: skill filter checkboxes ---------- */
  const skillChecks = document.querySelectorAll('.skill-check');
  const resultCount = document.getElementById('result-count');

  function applySkillFilter() {
    const checked = Array.from(skillChecks).filter((c) => c.checked).map((c) => c.value);
    let visible = 0;
    mentorCards.forEach((card) => {
      const alreadyHiddenByLive = card.classList.contains('is-hidden');
      const cardSkills = (card.dataset.skills || '').split(',');
      const matchesSkill = checked.length === 0 || checked.some((s) => cardSkills.includes(s));
      if (!matchesSkill) {
        card.classList.add('is-hidden');
      } else if (!alreadyHiddenByLive || checked.length === 0) {
        // only reveal if not currently suppressed by the live filter
        const activeSegment = document.querySelector('[data-segment].is-active');
        if (!activeSegment || activeSegment.dataset.segment !== 'live' || card.dataset.live === 'true') {
          card.classList.remove('is-hidden');
        }
      }
      if (!card.classList.contains('is-hidden')) visible += 1;
    });
    if (resultCount) resultCount.textContent = visible;
  }
  skillChecks.forEach((c) => c.addEventListener('change', applySkillFilter));

  /* ---------- Discovery Dashboard: search field narrows by name/skill text ---------- */
  const searchInput = document.getElementById('mentor-search');
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    mentorCards.forEach((card) => {
      const haystack = (card.dataset.search || '').toLowerCase();
      if (q && !haystack.includes(q)) {
        card.classList.add('is-hidden');
      } else {
        applySkillFilter();
      }
    });
  });

  /* ---------- Mentor Profile: RSVP toggle buttons ---------- */
  document.querySelectorAll('[data-rsvp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const going = btn.dataset.rsvp === 'going';
      if (going) {
        btn.dataset.rsvp = 'not-going';
        btn.textContent = 'RSVP';
        btn.classList.remove('bg-moss', 'text-white', 'border-moss');
        btn.classList.add('bg-white', 'text-ink', 'border-line');
      } else {
        btn.dataset.rsvp = 'going';
        btn.textContent = '✓ Going';
        btn.classList.remove('bg-white', 'text-ink', 'border-line');
        btn.classList.add('bg-moss', 'text-white', 'border-moss');
      }
    });
  });

  /* ---------- Mentor Profile: follow toggle ---------- */
  const followBtn = document.getElementById('follow-btn');
  followBtn?.addEventListener('click', () => {
    const following = followBtn.dataset.following === 'true';
    followBtn.dataset.following = (!following).toString();
    followBtn.textContent = following ? 'Follow' : 'Following ✓';
    followBtn.classList.toggle('bg-ink', !following);
    followBtn.classList.toggle('text-white', !following);
    followBtn.classList.toggle('bg-white', following);
    followBtn.classList.toggle('text-ink', following);
  });

  /* ---------- Mentor Profile: week strip day switch ---------- */
  document.querySelectorAll('[data-day]').forEach((day) => {
    day.addEventListener('click', () => {
      document.querySelectorAll('[data-day]').forEach((d) => d.classList.remove('bg-ink', 'text-white'));
      day.classList.add('bg-ink', 'text-white');
    });
  });

  /* ---------- Active Session: chat ---------- */
  const chatLog = document.getElementById('chat-log');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const quickReplies = document.querySelectorAll('[data-quick-reply]');

  function timestamp() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function appendMessage(text) {
    if (!chatLog) return;
    const wrap = document.createElement('div');
    wrap.className = 'flex gap-3 items-start';
    wrap.innerHTML = `
      <div class="avatar-shadow-wrap shrink-0">
        <div class="avatar-ghost w-9 h-9"></div>
        <div class="avatar-main w-9 h-9 text-[11px]" style="background:#6E62C9">YOU</div>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-baseline gap-2">
          <span class="text-sm font-semibold text-ink">You</span>
          <span class="text-[11px] font-mono text-inkmuted">${timestamp()}</span>
        </div>
        <div class="mt-1 inline-block bubble-default rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-ink">${text}</div>
      </div>
    `;
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    appendMessage(val.replace(/</g, '&lt;'));
    chatInput.value = '';
  });

  quickReplies.forEach((btn) => {
    btn.addEventListener('click', () => appendMessage(btn.dataset.quickReply));
  });

  /* ---------- Active Session: roadmap step reveal (cosmetic demo) ---------- */
  const roadmapSteps = document.querySelectorAll('[data-step]');
  const advanceBtn = document.getElementById('advance-step');
  advanceBtn?.addEventListener('click', () => {
    const stepsArr = Array.from(roadmapSteps);
    const activeIndex = stepsArr.findIndex((s) => s.classList.contains('is-active-step'));
    if (activeIndex === -1 || activeIndex === stepsArr.length - 1) return;
    const current = stepsArr[activeIndex];
    const next = stepsArr[activeIndex + 1];
    current.classList.remove('is-active-step');
    current.querySelector('.trail-dot')?.classList.remove('is-active');
    current.querySelector('.trail-dot')?.classList.add('is-done');
    current.querySelector('.trail-dot')?.innerHTML;
    next.classList.add('is-active-step');
    next.querySelector('.trail-dot')?.classList.add('is-active');
    if (activeIndex + 1 === stepsArr.length - 1) {
      advanceBtn.textContent = 'Final stretch';
    }
    if (activeIndex + 2 === stepsArr.length) {
      advanceBtn.disabled = true;
      advanceBtn.textContent = 'Routine complete';
      advanceBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
  });

});
