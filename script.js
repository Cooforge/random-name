(() => {
  'use strict';

  const DEFAULT_WORDS = [
    'An', 'Anh', 'Ái', 'Ánh', 'Ân', 'Bảo', 'Băng', 'Bình', 'Bích', 'Bùi',
    'Cẩm', 'Châu', 'Cường', 'Danh', 'Diễm', 'Diệu', 'Dung', 'Duy', 'Duyên', 'Dương',
    'Đạt', 'Đăng', 'Đặng', 'Đỗ', 'Đức', 'Gia', 'Giang', 'Hai', 'Hào', 'Hải',
    'Hạnh', 'Hạo', 'Hằng', 'Hân', 'Hiền', 'Hiếu', 'Hoa', 'Hoàng', 'Hồng', 'Huệ',
    'Huy', 'Huyền', 'Huỳnh', 'Hùng', 'Hưng', 'Hương', 'Khang', 'Khải', 'Khánh', 'Khoa',
    'Khởi', 'Khuyên', 'Kiên', 'Kiệt', 'Kim', 'Lan', 'Lâm', 'Lập', 'Lê', 'Linh',
    'Long', 'Lộc', 'Lý', 'Mai', 'Mạnh', 'Minh', 'Mỹ', 'Nam', 'Ngân', 'Nghĩa',
    'Ngọc', 'Ngô', 'Nguyên', 'Nguyễn', 'Nhật', 'Nhi', 'Nhung', 'Như', 'Niên', 'Oanh',
    'Phát', 'Phạm', 'Phong', 'Phú', 'Phúc', 'Phương', 'Phước', 'Phượng', 'Quang', 'Quân',
    'Quốc', 'Quỳnh', 'Sao', 'Sơn', 'Tài', 'Tân', 'Thanh', 'Thành', 'Thảo', 'Thái',
    'Thắng', 'Thiên', 'Thiện', 'Thịnh', 'Thọ', 'Thơ', 'Thư', 'Tiến', 'Tín', 'Toàn',
    'Trang', 'Trần', 'Trí', 'Trọng', 'Trung', 'Tuấn', 'Tuyết', 'Tùng', 'Vạn', 'Văn',
    'Vân', 'Việt', 'Vinh', 'Vĩnh', 'Võ', 'Vũ', 'Vượng', 'Vy', 'Xuân', 'Yến', 'Ý',
  ];

  const SURNAMES = new Set([
    'Bùi', 'Dương', 'Đặng', 'Đỗ', 'Hoàng', 'Huỳnh', 'Lê', 'Lý', 'Ngô', 'Nguyễn', 'Phạm', 'Trần', 'Võ', 'Vũ',
  ]);

  const STRICT_SURNAMES = new Set([
    'Bùi', 'Đặng', 'Đỗ', 'Huỳnh', 'Lê', 'Lý', 'Ngô', 'Nguyễn', 'Phạm', 'Trần', 'Võ', 'Vũ',
  ]);

  const MALE_WORDS = new Set([
    'Bình', 'Cường', 'Danh', 'Duy', 'Đạt', 'Đăng', 'Đức', 'Hào', 'Hải', 'Hạo',
    'Hiếu', 'Hoàng', 'Huy', 'Hùng', 'Hưng', 'Khang', 'Khải', 'Khoa', 'Khởi',
    'Kiên', 'Kiệt', 'Lâm', 'Lập', 'Long', 'Lộc', 'Mạnh', 'Nam', 'Nghĩa', 'Nhật',
    'Phát', 'Phong', 'Phú', 'Phúc', 'Phước', 'Quang', 'Quân', 'Quốc', 'Sơn',
    'Tài', 'Tân', 'Thành', 'Thái', 'Thắng', 'Thiện', 'Thịnh', 'Thọ', 'Tiến',
    'Tín', 'Toàn', 'Trí', 'Trọng', 'Trung', 'Tuấn', 'Tùng', 'Vạn', 'Văn', 'Việt',
    'Vinh', 'Vĩnh', 'Vượng',
  ]);

  const FEMALE_WORDS = new Set([
    'Ái', 'Ánh', 'Băng', 'Bích', 'Cẩm', 'Diễm', 'Diệu', 'Dung', 'Duyên', 'Hạnh',
    'Hằng', 'Hân', 'Hiền', 'Hoa', 'Hồng', 'Huệ', 'Huyền', 'Hương', 'Khuyên', 'Kim',
    'Lan', 'Linh', 'Mai', 'Mỹ', 'Ngân', 'Ngọc', 'Nhi', 'Nhung', 'Như', 'Oanh',
    'Phượng', 'Quỳnh', 'Sao', 'Thảo', 'Thơ', 'Thư', 'Trang', 'Tuyết', 'Vân', 'Vy',
    'Xuân', 'Yến', 'Ý',
  ]);

  const MALE_MIDDLE = new Set([
    'Bảo', 'Duy', 'Đức', 'Gia', 'Hải', 'Hoàng', 'Khải', 'Khánh', 'Minh',
    'Nhật', 'Phúc', 'Quang', 'Quốc', 'Thanh', 'Thái', 'Thiên', 'Thiện',
    'Trọng', 'Trung', 'Tuấn', 'Văn', 'Việt', 'Vĩnh', 'Xuân',
  ]);

  const FEMALE_MIDDLE = new Set([
    'Ái', 'Ánh', 'Băng', 'Bích', 'Cẩm', 'Diễm', 'Diệu', 'Gia', 'Hồng', 'Khánh',
    'Kim', 'Lan', 'Linh', 'Mai', 'Minh', 'Mỹ', 'Ngọc', 'Như', 'Phương',
    'Quỳnh', 'Thanh', 'Thảo', 'Thiên', 'Tuyết', 'Vân', 'Xuân', 'Yến',
  ]);

  const state = {
    words: [...DEFAULT_WORDS],
    wordCount: 3,
    gender: 'all',
    mode: 'natural',
    customSurname: '',
    speed: 5,
    isRunning: false,
    results: [],
    seenKeys: new Set(),
    searchQuery: '',
    nextId: 1,
    timerId: null,
    lastTickTime: 0,
    accumulator: 0,
    recentTimestamps: [],
  };

  const el = {
    sourceSummary: document.getElementById('source-summary'),
    surnameInput: document.getElementById('surname-input'),
    btnClearSurname: document.getElementById('btn-clear-surname'),
    speedRange: document.getElementById('speed-range'),
    speedValue: document.getElementById('speed-value'),
    btnToggleStream: document.getElementById('btn-toggle-stream'),
    btnGen1: document.getElementById('btn-gen-1'),
    btnGen10: document.getElementById('btn-gen-10'),
    btnGen50: document.getElementById('btn-gen-50'),
    btnCopyAll: document.getElementById('btn-copy-all'),
    btnExportTop: document.getElementById('btn-export-top'),
    btnClearAll: document.getElementById('btn-clear-all'),
    searchInput: document.getElementById('search-input'),
    statGenerated: document.getElementById('stat-generated'),
    statRate: document.getElementById('stat-rate'),
    statMax: document.getElementById('stat-max'),
    statRemaining: document.getElementById('stat-remaining'),
    alertBox: document.getElementById('alert-box'),
    resultsBody: document.getElementById('results-body'),
    emptyState: document.getElementById('empty-state'),
    toast: document.getElementById('toast'),
  };

  function parseVerticalWords(rawText) {
    const seen = new Set();
    const list = [];
    for (const raw of rawText.split(/\r?\n/)) {
      const cleaned = raw.replace(/^\uFEFF/, '').trim().replace(/\s+/g, ' ');
      if (!cleaned) continue;
      const key = cleaned.toLocaleLowerCase('vi');
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(cleaned);
    }
    return list;
  }

  function classify(word) {
    const isSurname = SURNAMES.has(word);
    let gender = 'unisex';
    if (MALE_WORDS.has(word) && !FEMALE_WORDS.has(word)) gender = 'male';
    else if (FEMALE_WORDS.has(word) && !MALE_WORDS.has(word)) gender = 'female';
    return { word, isSurname, gender };
  }

  function buildPools() {
    const unique = parseVerticalWords(state.words.join('\n'));
    const classified = unique.map(classify);
    const surnames = classified.filter((c) => c.isSurname).map((c) => c.word);
    const nonStrict = classified.filter((c) => !STRICT_SURNAMES.has(c.word));

    const filterGender = (arr) => {
      if (state.gender === 'male') {
        return arr.filter((c) => c.gender === 'male' || c.gender === 'unisex').map((c) => c.word);
      }
      if (state.gender === 'female') {
        return arr.filter((c) => c.gender === 'female' || c.gender === 'unisex').map((c) => c.word);
      }
      return arr.map((c) => c.word);
    };

    const normalizedSurname = state.customSurname.trim().replace(/\s+/g, ' ');
    const hasCustomSurname = normalizedSurname.length > 0;

    if (state.mode === 'free') {
      const filtered = filterGender(state.gender === 'all' ? classified : nonStrict);
      const pool = filtered.length >= state.wordCount ? filtered : unique;
      return {
        firstPool: hasCustomSurname ? [normalizedSurname] : pool,
        middlePool: pool,
        lastPool: pool,
      };
    }

    const firstPool = hasCustomSurname
      ? [normalizedSurname]
      : surnames.length > 0
        ? surnames
        : unique;
    const rawLast = filterGender(nonStrict);
    const lastPool = rawLast.length > 0 ? rawLast : unique;

    let middlePool;
    if (state.gender === 'male') {
      const pref = lastPool.filter((w) => MALE_MIDDLE.has(w));
      middlePool = pref.length > 0 ? pref : lastPool;
    } else if (state.gender === 'female') {
      const pref = lastPool.filter((w) => FEMALE_MIDDLE.has(w));
      middlePool = pref.length > 0 ? pref : lastPool;
    } else {
      const pref = lastPool.filter((w) => MALE_MIDDLE.has(w) || FEMALE_MIDDLE.has(w));
      middlePool = pref.length > 0 ? pref : lastPool;
    }

    return { firstPool, middlePool, lastPool };
  }

  function countMaxCombinations(pools) {
    const { firstPool, middlePool, lastPool } = pools;
    if (firstPool.length === 0 || lastPool.length === 0) return 0;
    const lastSet = new Set(lastPool);

    if (state.wordCount === 2) {
      let total = 0;
      for (const a of firstPool) total += lastPool.length - (lastSet.has(a) ? 1 : 0);
      return total;
    }

    if (middlePool.length === 0) return 0;
    let total = 0;
    for (const a of firstPool) {
      for (const b of middlePool) {
        if (a === b) continue;
        let sub = 0;
        if (lastSet.has(a)) sub += 1;
        if (lastSet.has(b)) sub += 1;
        total += Math.max(0, lastPool.length - sub);
      }
    }
    return total;
  }

  function inferGenderTag(parts) {
    if (state.gender === 'male') return 'Nam';
    if (state.gender === 'female') return 'Nữ';
    const last = parts[parts.length - 1];
    if (MALE_WORDS.has(last) && !FEMALE_WORDS.has(last)) return 'Nam';
    if (FEMALE_WORDS.has(last) && !MALE_WORDS.has(last)) return 'Nữ';
    if (parts.length === 3) {
      const mid = parts[1];
      if (mid === 'Văn' || (MALE_WORDS.has(mid) && !FEMALE_WORDS.has(mid))) return 'Nam';
      if (FEMALE_WORDS.has(mid) && !MALE_WORDS.has(mid)) return 'Nữ';
    }
    return 'Trung tính';
  }

  function generateOne(pools) {
    const { firstPool, middlePool, lastPool } = pools;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    if (firstPool.length === 0 || lastPool.length === 0) return null;
    if (state.wordCount === 3 && middlePool.length === 0) return null;

    for (let attempt = 0; attempt < 250; attempt++) {
      const a = pick(firstPool);
      if (state.wordCount === 2) {
        const b = pick(lastPool);
        if (a === b) continue;
        const name = `${a} ${b}`;
        const key = name.toLocaleLowerCase('vi');
        if (!state.seenKeys.has(key)) return { name, key, parts: [a, b] };
      } else {
        const b = pick(middlePool);
        if (a === b) continue;
        const c = pick(lastPool);
        if (c === a || c === b) continue;
        const name = `${a} ${b} ${c}`;
        const key = name.toLocaleLowerCase('vi');
        if (!state.seenKeys.has(key)) return { name, key, parts: [a, b, c] };
      }
    }

    const startA = Math.floor(Math.random() * firstPool.length);
    for (let i = 0; i < firstPool.length; i++) {
      const a = firstPool[(startA + i) % firstPool.length];
      if (state.wordCount === 2) {
        const startB = Math.floor(Math.random() * lastPool.length);
        for (let j = 0; j < lastPool.length; j++) {
          const b = lastPool[(startB + j) % lastPool.length];
          if (a === b) continue;
          const name = `${a} ${b}`;
          const key = name.toLocaleLowerCase('vi');
          if (!state.seenKeys.has(key)) return { name, key, parts: [a, b] };
        }
      } else {
        const startB = Math.floor(Math.random() * middlePool.length);
        for (let j = 0; j < middlePool.length; j++) {
          const b = middlePool[(startB + j) % middlePool.length];
          if (a === b) continue;
          const startC = Math.floor(Math.random() * lastPool.length);
          for (let k = 0; k < lastPool.length; k++) {
            const c = lastPool[(startC + k) % lastPool.length];
            if (c === a || c === b) continue;
            const name = `${a} ${b} ${c}`;
            const key = name.toLocaleLowerCase('vi');
            if (!state.seenKeys.has(key)) return { name, key, parts: [a, b, c] };
          }
        }
      }
    }
    return null;
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.add('hidden'), 2400);
  }

  function showAlert(message) {
    if (!message) {
      el.alertBox.classList.add('hidden');
      el.alertBox.textContent = '';
      return;
    }
    el.alertBox.textContent = message;
    el.alertBox.classList.remove('hidden');
  }

  function formatTime() {
    return new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  }

  function countExistingMatchingCurrentPool(pools) {
    const firstSet = new Set(pools.firstPool);
    const middleSet = new Set(pools.middlePool);
    const lastSet = new Set(pools.lastPool);
    const normalizedSurname = state.customSurname.trim().replace(/\s+/g, ' ');
    let count = 0;
    for (const item of state.results) {
      if (item.parts.length !== state.wordCount) continue;
      if (normalizedSurname) {
        if (item.parts[0] !== normalizedSurname) continue;
        if (state.wordCount === 2) {
          if (lastSet.has(item.parts[1])) count++;
        } else {
          if (middleSet.has(item.parts[1]) && lastSet.has(item.parts[2])) count++;
        }
        continue;
      }
      if (state.wordCount === 2) {
        if (firstSet.has(item.parts[0]) && lastSet.has(item.parts[1])) count++;
      } else {
        if (firstSet.has(item.parts[0]) && middleSet.has(item.parts[1]) && lastSet.has(item.parts[2])) count++;
      }
    }
    return count;
  }

  function updateStats() {
    const pools = buildPools();
    const maxCombo = countMaxCombinations(pools);
    const usedInPool = countExistingMatchingCurrentPool(pools);
    const remaining = Math.max(0, maxCombo - usedInPool);

    el.sourceSummary.textContent = `${state.words.length} từ đơn (.txt)`;
    el.statGenerated.textContent = state.results.length.toLocaleString('vi-VN');
    el.statMax.textContent = maxCombo.toLocaleString('vi-VN');
    el.statRemaining.textContent = remaining.toLocaleString('vi-VN');

    const now = performance.now();
    state.recentTimestamps = state.recentTimestamps.filter((t) => now - t <= 1000);
    el.statRate.textContent = state.isRunning ? state.recentTimestamps.length.toFixed(1) : '0.0';

    const hasItems = state.results.length > 0;
    el.btnCopyAll.disabled = !hasItems;
    el.btnExportTop.disabled = !hasItems;
    el.btnClearAll.disabled = !hasItems;
  }

  function renderTable() {
    const query = state.searchQuery.trim().toLocaleLowerCase('vi');
    const visible = query
      ? state.results.filter((r) => r.name.toLocaleLowerCase('vi').includes(query))
      : state.results;

    if (visible.length === 0) {
      el.resultsBody.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      updateStats();
      return;
    }

    el.emptyState.classList.add('hidden');
    const fragment = document.createDocumentFragment();
    const slice = visible.slice(0, 500);

    for (const row of slice) {
      const tr = document.createElement('tr');
      const tdId = document.createElement('td');
      tdId.className = 'col-index';
      tdId.textContent = String(row.id);

      const tdName = document.createElement('td');
      tdName.className = 'name-cell';
      tdName.textContent = row.name;

      const tdGender = document.createElement('td');
      tdGender.className = 'col-gender';
      tdGender.textContent = row.genderTag;

      const tdTime = document.createElement('td');
      tdTime.className = 'col-time';
      tdTime.textContent = row.time;

      tr.append(tdId, tdName, tdGender, tdTime);
      fragment.appendChild(tr);
    }

    el.resultsBody.innerHTML = '';
    el.resultsBody.appendChild(fragment);
    updateStats();
  }

  function generateBatch(count) {
    const pools = buildPools();
    let created = 0;
    let exhausted = false;
    const nowPerf = performance.now();
    const timeLabel = formatTime();

    for (let i = 0; i < count; i++) {
      const candidate = generateOne(pools);
      if (!candidate) {
        exhausted = true;
        break;
      }
      state.seenKeys.add(candidate.key);
      state.results.unshift({
        id: state.nextId++,
        name: candidate.name,
        parts: candidate.parts,
        genderTag: inferGenderTag(candidate.parts),
        time: timeLabel,
      });
      state.recentTimestamps.push(nowPerf);
      created++;
    }

    if (exhausted) {
      stopStream();
      showAlert('Đã hết tổ hợp tên không trùng lặp cho cấu hình và file .txt hiện tại.');
    } else if (created > 0) {
      showAlert('');
    }

    renderTable();
    return created;
  }

  function startStream() {
    if (state.isRunning) return;
    state.isRunning = true;
    state.lastTickTime = performance.now();
    state.accumulator = 0;
    el.btnToggleStream.textContent = 'Tạm dừng';
    el.btnToggleStream.classList.add('running');

    state.timerId = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.25, (now - state.lastTickTime) / 1000);
      state.lastTickTime = now;
      state.accumulator += dt * state.speed;
      const toCreate = Math.floor(state.accumulator);
      if (toCreate > 0) {
        state.accumulator -= toCreate;
        generateBatch(Math.min(toCreate, 25));
      } else {
        updateStats();
      }
    }, 50);
  }

  function stopStream() {
    state.isRunning = false;
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    el.btnToggleStream.textContent = 'Bắt đầu tạo tự động';
    el.btnToggleStream.classList.remove('running');
    updateStats();
  }

  function setActiveButtons(selector, attr, value) {
    document.querySelectorAll(selector).forEach((btn) => {
      const active = btn.getAttribute(attr) === String(value);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  // Bind controls
  document.querySelectorAll('[data-word-count]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wordCount = Number(btn.getAttribute('data-word-count'));
      setActiveButtons('[data-word-count]', 'data-word-count', state.wordCount);
      showAlert('');
      updateStats();
    });
  });

  document.querySelectorAll('[data-gender]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gender = btn.getAttribute('data-gender');
      setActiveButtons('[data-gender]', 'data-gender', state.gender);
      showAlert('');
      updateStats();
    });
  });

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.getAttribute('data-mode');
      setActiveButtons('[data-mode]', 'data-mode', state.mode);
      showAlert('');
      updateStats();
    });
  });

  if (el.surnameInput) {
    el.surnameInput.addEventListener('input', () => {
      state.customSurname = el.surnameInput.value;
      if (el.btnClearSurname) {
        el.btnClearSurname.classList.toggle('hidden', state.customSurname.trim().length === 0);
      }
      showAlert('');
      updateStats();
    });
  }

  if (el.btnClearSurname) {
    el.btnClearSurname.addEventListener('click', () => {
      state.customSurname = '';
      if (el.surnameInput) el.surnameInput.value = '';
      el.btnClearSurname.classList.add('hidden');
      showAlert('');
      updateStats();
    });
  }

  el.speedRange.addEventListener('input', () => {
    state.speed = Number(el.speedRange.value);
    el.speedValue.textContent = String(state.speed);
  });

  document.querySelectorAll('[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = Number(btn.getAttribute('data-speed'));
      state.speed = v;
      el.speedRange.value = String(v);
      el.speedValue.textContent = String(v);
    });
  });

  el.btnToggleStream.addEventListener('click', () => {
    if (state.isRunning) stopStream();
    else startStream();
  });

  el.btnGen1.addEventListener('click', () => generateBatch(1));
  el.btnGen10.addEventListener('click', () => generateBatch(10));
  el.btnGen50.addEventListener('click', () => generateBatch(50));

  el.searchInput.addEventListener('input', () => {
    state.searchQuery = el.searchInput.value;
    renderTable();
  });

  el.btnClearAll.addEventListener('click', () => {
    stopStream();
    state.results = [];
    state.seenKeys.clear();
    state.nextId = 1;
    state.recentTimestamps = [];
    showAlert('');
    renderTable();
    showToast('Đã xóa toàn bộ danh sách tên.');
  });

  async function copyAll() {
    if (state.results.length === 0) return;
    const text = state.results.map((r) => r.name).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Đã sao chép ${state.results.length} tên.`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`Đã sao chép ${state.results.length} tên.`);
    }
  }

  function exportTxt() {
    if (state.results.length === 0) return;
    const text = state.results.map((r) => r.name).join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ten-viet-ngau-nhien-${state.wordCount}-chu.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Đã xuất ${state.results.length} tên ra file .txt.`);
  }

  el.btnCopyAll.addEventListener('click', copyAll);
  el.btnExportTop.addEventListener('click', exportTxt);

  // Auto-load local Ten_da_loc_trung_lap_A-Z.txt if placed alongside index.html on GitHub Pages
  fetch('./Ten_da_loc_trung_lap_A-Z.txt')
    .then(async (res) => {
      if (!res.ok) return null;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html')) return null;
      const text = await res.text();
      if (/<!doctype|<html|<head/i.test(text)) return null;
      return text;
    })
    .then((text) => {
      if (!text) return;
      const parsed = parseVerticalWords(text);
      if (parsed.length >= 2) {
        state.words = parsed;
        updateStats();
      }
    })
    .catch(() => {
      // Silently keep embedded DEFAULT_WORDS fallback
    });

  renderTable();
})();
