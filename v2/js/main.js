/* 怎么把大象放进冰箱 · 雾蓝终端
 * 原版：github.com/ruohanL/PutAnElephantInTheRefrigerator
 * 无依赖重写；视觉语言参考开源插件 dsh-TUI（DeepSeek Harness TUI）的 Mist Blue 主题。
 */
(function () {
  'use strict';

  var output = document.getElementById('output');
  var screenEl = document.getElementById('screen');
  var form = document.getElementById('form');
  var input = document.getElementById('cmd');
  var themeBtn = document.getElementById('theme-toggle');
  var sbTheme = document.getElementById('sb-theme');

  if (!output || !screenEl || !form || !input) {
    return;
  }

  /* ============================================================
   * 像素画：大象吉祥物 + 像素字标
   * ============================================================ */

  var MASCOT = [
    '..........HHHHHHHH..........',
    '........HHBBBBBBBBHH........',
    '.......HBBBBBBBBBBBBH.......',
    '......HBBBBBBBBBBBBBBH......',
    '.....HBBBBBBBBBBBBBBBBH.....',
    '...HHBBBBBBBBBBBBBBBBBBHH...',
    '..HHBBBBBBBBBBBBBBBBBBBBHH..',
    '.HBBLLBBBBBBBBBBBBBBBBLLBBH.',
    '.HBBLLBBKKBBBBBBBBKKBBLLBBH.',
    '.HBBLLBBKKBBBBBBBBKKBBLLBBH.',
    '.HBBLLBBBBBBBBBBBBBBBBLLBBH.',
    '.HBLLBBPPBBBBBBBBBBPPBBLLBH.',
    '..HDDBBBBBBBBBBBBBBBBBBDDH..',
    '...HBBBBWWBBBBBBBBWWBBBBH...',
    '.....HBBBWBBBBBBBBWBBBH.....',
    '......HBBBBBBBBBBBBBBH......',
    '........HBBBBBBBBBBH........',
    '..........HBBBBBBH..........',
    '..........HBBBBBBH..........',
    '...........HBBBBBBH.........',
    '............HBBBBBBBH.......',
    '.............HBBBBBBKH......',
    '................HBBBKH......',
    '..................HBBH......'
  ];

  var MASCOT_CLASS = {
    B: 'px-b', // 身体蓝
    H: 'px-h', // 边缘高光
    D: 'px-d', // 深蓝阴影
    L: 'px-l', // 耳内浅蓝
    W: 'px-w', // 象牙白
    K: 'px-k', // 眼睛 / 鼻孔
    P: 'px-p'  // 腮红
  };

  function renderMascot() {
    var host = document.getElementById('mascot');
    if (!host) {
      return;
    }
    var paths = {};
    for (var y = 0; y < MASCOT.length; y++) {
      var row = MASCOT[y];
      for (var x = 0; x < row.length; x++) {
        var key = row.charAt(x);
        if (key === '.') {
          continue;
        }
        paths[key] = (paths[key] || '') + 'M' + x + ' ' + y + 'h1v1h-1z';
      }
    }
    var svg = '';
    for (var k in paths) {
      if (Object.prototype.hasOwnProperty.call(paths, k)) {
        svg += '<path class="px ' + MASCOT_CLASS[k] + '" d="' + paths[k] + '"/>';
      }
    }
    host.innerHTML =
      '<svg viewBox="0 0 28 ' + MASCOT.length + '" xmlns="http://www.w3.org/2000/svg" ' +
      'shape-rendering="crispEdges" focusable="false">' + svg + '</svg>';
  }

  /* 5 x 7 像素字形 */
  var GLYPHS = {
    'E': ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
    'L': ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
    'P': ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
    'H': ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    'A': ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    'N': ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
    'T': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
    'I': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
    'F': ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
    'R': ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
    'D': ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
    'G': ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.###.'],
    ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....']
  };

  function wordPath(text, ox, oy) {
    var d = '';
    for (var i = 0; i < text.length; i++) {
      var glyph = GLYPHS[text.charAt(i)];
      if (!glyph) {
        continue;
      }
      for (var y = 0; y < 7; y++) {
        var row = glyph[y];
        for (var x = 0; x < 5; x++) {
          if (row.charAt(x) === '#') {
            d += 'M' + (ox + i * 6 + x) + ' ' + (oy + y) + 'h1v1h-1z';
          }
        }
      }
    }
    return d;
  }

  function renderWordmark() {
    var host = document.getElementById('wordmark');
    if (!host) {
      return;
    }
    var lineA = wordPath('ELEPHANT', 0, 0);
    var lineB = wordPath('IN FRIDGE', 0, 9);
    host.innerHTML =
      '<svg viewBox="0 0 53 16" xmlns="http://www.w3.org/2000/svg" ' +
      'shape-rendering="crispEdges" focusable="false" role="presentation">' +
        '<defs>' +
          '<linearGradient id="wm-grad-a" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" class="wm-stop-a1"/><stop offset="1" class="wm-stop-a2"/>' +
          '</linearGradient>' +
          '<linearGradient id="wm-grad-b" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" class="wm-stop-b1"/><stop offset="1" class="wm-stop-b2"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<path class="wm-a" fill="url(#wm-grad-a)" d="' + lineA + '"/>' +
        '<path class="wm-b" fill="url(#wm-grad-b)" d="' + lineB + '"/>' +
      '</svg>';
  }

  /* ============================================================
   * 主题：雾蓝 · 深色 / 浅色（Mist Blue dark / light）
   * ============================================================ */

  var THEME_KEY = 'elephant-theme';

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    var isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');

    if (sbTheme) {
      sbTheme.textContent = isLight ? '浅色主题' : '深色主题';
    }
    if (themeBtn) {
      themeBtn.textContent = isLight ? '◐ 雾蓝 · 浅色' : '◐ 雾蓝 · 深色';
      themeBtn.setAttribute('aria-label', isLight ? '切换为雾蓝深色主题' : '切换为雾蓝浅色主题');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isLight ? '#ffffff' : '#0b0f1a');
    }
    try {
      localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
    } catch (e) {}
  }

  function themeReply(theme) {
    return theme === 'light'
      ? '已切换主题：雾蓝 · 浅色'
      : '已切换主题：雾蓝 · 深色';
  }

  applyTheme(getTheme());

  if (themeBtn) {
    themeBtn.addEventListener('click', function (event) {
      applyTheme(getTheme() === 'light' ? 'dark' : 'light');
      if (event.detail > 0) {
        // 鼠标 / 触屏点击后直接回到输入框；键盘激活时保留按钮焦点
        input.focus({ preventScroll: true });
      }
    });
  }

  /* ============================================================
   * 游戏文本
   * ============================================================ */

  var PUNCH_ANSWER = '231';
  var WRONG_ANSWERS = ['123', '132', '213', '312', '321'];

  var TEXT = {
    start: [
      '怎么把大象放进冰箱？',
      '',
      '  1. 关上冰箱门',
      '  2. 打开冰箱门',
      '  3. 把大象放进去',
      '',
      '请输入正确的数字排列顺序（如 123），回车确认。'
    ].join('\n'),
    help: [
      '可用指令：',
      '',
      '  start             开始 / 重新开始游戏',
      '  clear             清空屏幕',
      '  help              显示这条帮助',
      '  theme [light|dark] 切换深色 / 浅色主题',
      '  ↑ / ↓             回溯历史输入',
      '',
      '游戏进行时，直接输入三位数字的排列（如 123）作答。',
      '指令前加 / 也可以，例如 /help、/theme light。'
    ].join('\n'),
    unknown: '输入有误。没有这条指令，输入 help 查看可用指令。',
    wrong: '答案错误，请重新输入。',
    punch: '你不能把大象放进冰箱！！！',
    again: '输入 start 再来一次 · 输入 clear 清屏 · 输入 theme 换肤'
  };

  /* ============================================================
   * 输出
   * ============================================================ */

  function scrollToBottom() {
    output.scrollTop = output.scrollHeight;
  }

  function createLine(tagText, tagClass, bodyText, lineClass) {
    var line = document.createElement('div');
    line.className = 'line' + (lineClass ? ' ' + lineClass : '');

    var tag = document.createElement('span');
    tag.className = 'tag' + (tagClass ? ' ' + tagClass : '');
    tag.textContent = tagText || '';

    var body = document.createElement('span');
    body.className = 'body';
    body.textContent = bodyText;

    line.appendChild(tag);
    line.appendChild(body);
    return line;
  }

  function appendLine(line) {
    output.appendChild(line);
    scrollToBottom();
  }

  function echoUser(text) {
    appendLine(createLine('[B->]', 'user', text, 'is-user'));
  }

  function reply(text, variant) {
    appendLine(createLine('[A:]', 'ai', text, variant || ''));
  }

  function note(text) {
    appendLine(createLine('', '', text, 'is-note'));
  }

  /* ============================================================
   * 指令
   * ============================================================ */

  function runCommand(text) {
    echoUser(text);

    var tokens = text.toLowerCase().split(/\s+/);
    var command = tokens[0].replace(/^\/+/, '');

    if (command === 'clear') {
      output.textContent = '';
      return;
    }

    if (command === 'start') {
      reply(TEXT.start, 'is-card');
    } else if (command === 'help') {
      reply(TEXT.help);
    } else if (command === 'theme') {
      var option = tokens[1];
      if (option && option !== 'light' && option !== 'dark') {
        reply('未知主题。用法：theme [light|dark]', 'is-error');
      } else {
        if (option === 'light' || option === 'dark') {
          applyTheme(option);
        } else {
          applyTheme(getTheme() === 'light' ? 'dark' : 'light');
        }
        reply(themeReply(getTheme()));
      }
    } else if (text === PUNCH_ANSWER) {
      reply(TEXT.punch, 'is-punch');
      note(TEXT.again);
    } else if (WRONG_ANSWERS.indexOf(text) !== -1) {
      reply(TEXT.wrong, 'is-error');
    } else {
      reply(TEXT.unknown, 'is-error');
    }
  }

  /* ---------- 历史记录（↑ / ↓） ---------- */

  var history = [];
  var historyIndex = -1; // -1 表示当前正在编辑的草稿
  var draft = '';

  function setInputValue(value) {
    input.value = value;
    var end = value.length;
    if (typeof input.setSelectionRange === 'function') {
      input.setSelectionRange(end, end);
    }
  }

  input.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowUp') {
      if (!history.length) {
        return;
      }
      event.preventDefault();
      if (historyIndex === -1) {
        draft = input.value;
        historyIndex = history.length - 1;
      } else if (historyIndex > 0) {
        historyIndex -= 1;
      }
      setInputValue(history[historyIndex]);
    } else if (event.key === 'ArrowDown') {
      if (historyIndex === -1) {
        return;
      }
      event.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        setInputValue(history[historyIndex]);
      } else {
        historyIndex = -1;
        setInputValue(draft);
      }
    }
  });

  /* ---------- 提交 ---------- */

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var text = input.value.trim();
    input.value = '';
    historyIndex = -1;
    draft = '';

    if (!text) {
      input.focus({ preventScroll: true });
      return;
    }

    if (history[history.length - 1] !== text) {
      history.push(text);
    }

    runCommand(text);
  });

  /* ---------- 焦点 ---------- */

  screenEl.addEventListener('click', function (event) {
    if (event.target === input) {
      return;
    }
    var selection = window.getSelection ? String(window.getSelection()) : '';
    if (selection.length > 0) {
      return; // 正在选中文字时不抢焦点
    }
    input.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.isComposing) {
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    var target = event.target;
    if (target === input) {
      return;
    }
    if (target && target.nodeType === 1) {
      var tag = target.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA' ||
          tag === 'SELECT' || target.isContentEditable) {
        return; // 不抢按钮等可交互元素的键盘事件
      }
    }
    if (event.key === 'Enter' || event.key.length === 1) {
      input.focus({ preventScroll: true });
    }
  });

  /* ---------- 启动 ---------- */

  renderMascot();
  renderWordmark();

  var finePointer = window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    input.focus({ preventScroll: true });
  }
}());
