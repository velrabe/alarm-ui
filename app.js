(function () {
  const screens = document.querySelectorAll('.screen');
  const navButtons = document.querySelectorAll('.screen-nav-btn');
  let currentScreen = 'home';

  function refreshIcons() {
    if (window.lucide) {
      lucide.createIcons();
    }
  }

  var chatMessages = document.getElementById('chatMessages');

  function scrollChatToBottom() {
    if (!chatMessages) return;
    requestAnimationFrame(function () {
      chatMessages.scrollTop = chatMessages.scrollHeight;
      requestAnimationFrame(function () {
        chatMessages.scrollTop = chatMessages.scrollHeight;
      });
    });
  }

  function showScreen(name) {
    currentScreen = name;
    screens.forEach(function (screen) {
      screen.classList.toggle('screen-active', screen.dataset.screen === name);
    });
    navButtons.forEach(function (btn) {
      btn.classList.toggle('screen-nav-btn-active', btn.dataset.screen === name);
    });
    if (name === 'chat') {
      scrollChatToBottom();
    }
    refreshIcons();
  }

  document.querySelectorAll('[data-nav]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var target = el.dataset.nav;
      if (el.classList.contains('toggle-switch')) return;
      if (el.classList.contains('alarm-action-btn') && !target) return;
      if (el.classList.contains('alarm-card-container') && e.target.closest('.toggle-switch, .alarm-action-btn')) {
        return;
      }
      e.stopPropagation();
      showScreen(target);
    });
  });

  document.querySelectorAll('.alarm-card-container').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.toggle-switch, .alarm-action-btn')) return;
      showScreen('edit');
    });
  });

  navButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      showScreen(btn.dataset.screen);
    });
  });

  document.querySelectorAll('.toggle-switch').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle.classList.toggle('toggle-on');
    });
  });

  document.querySelectorAll('#editDays .edit-day-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('edit-day-active');
    });
  });

  var slides = document.querySelectorAll('.character-slide');
  var dots = document.querySelectorAll('.character-dot');

  function goToSlide(index) {
    slides.forEach(function (slide, i) {
      slide.classList.toggle('character-slide-active', i === index);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('character-dot-active', i === index);
    });
    refreshIcons();
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var idx = parseInt(dot.dataset.slide, 10);
      if (idx < slides.length) goToSlide(idx);
    });
  });

  var chooseBtn = document.getElementById('chooseCharacterBtn');
  var selectedCharacterEl = document.getElementById('selectedCharacter');

  if (chooseBtn) {
    chooseBtn.addEventListener('click', function () {
      var activeSlide = document.querySelector('.character-slide-active');
      if (activeSlide && selectedCharacterEl) {
        selectedCharacterEl.textContent = activeSlide.dataset.character;
      }
      showScreen('edit');
    });
  }

  function updateApproveAllState() {
    var proposals = document.querySelectorAll('.chat-message-goal-proposal');
    var pending = 0;
    proposals.forEach(function (row) {
      if (!row.classList.contains('chat-goal-approved') && !row.classList.contains('chat-goal-declined')) {
        pending += 1;
      }
    });
    var approveAllRow = document.getElementById('approveAllRow');
    var approveAllBtnEl = document.getElementById('approveAllBtn');
    if (pending === 0) {
      if (approveAllRow) approveAllRow.classList.add('chat-approve-all-hidden');
    } else {
      if (approveAllRow) approveAllRow.classList.remove('chat-approve-all-hidden');
      if (approveAllBtnEl) approveAllBtnEl.disabled = false;
    }
  }

  function setGoalState(row, state) {
    if (!row) return;
    row.classList.remove('chat-goal-approved', 'chat-goal-declined');
    var statusText = row.querySelector('.chat-goal-status-text');
    var statusIconWrap = row.querySelector('.chat-goal-status-icon-wrapper');
    if (state === 'approved') {
      row.classList.add('chat-goal-approved');
      if (statusText) statusText.textContent = 'Added to your goals';
      if (statusIconWrap) {
        statusIconWrap.style.background = '';
        statusIconWrap.style.color = '';
        statusIconWrap.innerHTML = '<i data-lucide="check" class="icon-svg chat-goal-status-icon"></i>';
      }
    } else if (state === 'declined') {
      row.classList.add('chat-goal-declined');
      if (statusText) statusText.textContent = 'Declined';
      if (statusIconWrap) {
        statusIconWrap.innerHTML = '<i data-lucide="x" class="icon-svg chat-goal-status-icon"></i>';
        statusIconWrap.style.background = 'rgba(239, 68, 68, 0.1)';
        statusIconWrap.style.color = '#ef4444';
      }
    }
    updateApproveAllState();
    scrollChatToBottom();
    refreshIcons();
  }

  document.querySelectorAll('.chat-message-goal-proposal').forEach(function (row) {
    var approveBtn = row.querySelector('[data-goal-action="approve"]');
    var declineBtn = row.querySelector('[data-goal-action="decline"]');
    if (approveBtn) {
      approveBtn.addEventListener('click', function () {
        setGoalState(row, 'approved');
      });
    }
    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        setGoalState(row, 'declined');
      });
    }
  });

  var approveAllBtn = document.getElementById('approveAllBtn');
  if (approveAllBtn) {
    approveAllBtn.addEventListener('click', function () {
      document.querySelectorAll('.chat-message-goal-proposal').forEach(function (row) {
        if (!row.classList.contains('chat-goal-approved') && !row.classList.contains('chat-goal-declined')) {
          setGoalState(row, 'approved');
        }
      });
    });
  }

  var chatMicBtn = document.getElementById('chatMicBtn');
  var voiceUserMsg = document.getElementById('voiceUserMsg');

  if (chatMicBtn) {
    chatMicBtn.addEventListener('click', function () {
      chatMicBtn.classList.add('chat-mic-btn-active');
      if (voiceUserMsg) {
        voiceUserMsg.style.display = 'flex';
      }
      setTimeout(function () {
        chatMicBtn.classList.remove('chat-mic-btn-active');
        scrollChatToBottom();
      }, 400);
    });
  }

  var previewVoiceBtn = document.getElementById('previewVoiceBtn');
  if (previewVoiceBtn) {
    previewVoiceBtn.addEventListener('click', function () {
      previewVoiceBtn.classList.add('edit-preview-voice-btn-active');
      setTimeout(function () {
        previewVoiceBtn.classList.remove('edit-preview-voice-btn-active');
      }, 1800);
    });
  }

  var chatInput = document.querySelector('.chat-input-field');
  var chatSendBtn = document.getElementById('chatSendBtn');

  if (chatSendBtn && chatInput && chatMessages) {
    chatSendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendChatMessage();
    });
  }

  function sendChatMessage() {
    var text = chatInput.value.trim();
    if (!text) return;

    var row = document.createElement('div');
    row.className = 'chat-message-row chat-message-user';
    row.innerHTML =
      '<div class="chat-bubble-container chat-bubble-user">' +
      '<p class="chat-bubble-text"></p></div>';
    row.querySelector('.chat-bubble-text').textContent = text;
    chatMessages.appendChild(row);
    chatInput.value = '';
    scrollChatToBottom();
  }

  document.querySelectorAll('.goal-card-container').forEach(function (card) {
    card.addEventListener('click', function () {
      if (card.classList.contains('goal-card-added')) {
        card.classList.toggle('goal-card-completed');
        return;
      }
      var checkbox = card.querySelector('.goal-checkbox');
      if (checkbox) {
        checkbox.classList.toggle('goal-checkbox-checked');
      }
    });
  });

  document.querySelectorAll('.wakeup-goal-row-container').forEach(function (row) {
    row.addEventListener('click', function () {
      row.classList.toggle('wakeup-goal-row-done');
    });
  });

  document.querySelectorAll('.character-listen-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      btn.classList.add('character-listen-btn-listening');
      setTimeout(function () {
        btn.classList.remove('character-listen-btn-listening');
      }, 1500);
    });
  });

  document.addEventListener('keydown', function (e) {
    var map = {
      '1': 'home',
      '2': 'edit',
      '3': 'chat',
      '4': 'wakeup',
      '5': 'character'
    };
    if (map[e.key]) showScreen(map[e.key]);
  });

  if (location.hash) {
    var hash = location.hash.replace('#', '');
    if (hash) showScreen(hash);
  }

  window.addEventListener('hashchange', function () {
    var hash = location.hash.replace('#', '');
    if (hash) showScreen(hash);
  });

  refreshIcons();
  scrollChatToBottom();
  updateApproveAllState();

  document.querySelectorAll('.character-photo-img, .wakeup-coach-avatar-img, .chat-avatar-small-img, .chat-avatar-img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.visibility = 'hidden';
    });
  });
})();
