/* ==========================================================================
   ERCCS-05 平台外壳、图表与交互（无依赖）
   ========================================================================== */
(function () {
  'use strict';

  var ICON = {
    map: '<path d="M9 3 3 5.4v10.2L9 13l6 2.4V5.4L9 3Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M9 3v10M15 5.4 21 3v10.2L15 13" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    dash: '<rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" fill="none" stroke-width="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" fill="none" stroke-width="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" fill="none" stroke-width="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.2" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5v-15Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M8 7h7M8 10.5h5" stroke="currentColor" stroke-width="1.3"/>',
    play: '<circle cx="12" cy="12" r="8.6" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="m10.4 9.2 4.2 2.8-4.2 2.8V9.2Z" fill="currentColor"/>',
    follow: '<path d="M4 17c3-6 7-9 16-9" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="6" cy="18" r="2" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M14 5h6v6" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    case: '<rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M9 6V4.6A1.6 1.6 0 0 1 10.6 3h2.8A1.6 1.6 0 0 1 15 4.6V6" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    bank: '<path d="M4 9h16M6 9V19M11 9V19M16 9V19M4 19h16" stroke="currentColor" stroke-width="1.3"/><path d="m12 3 8 4H4l8-4Z" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    paper: '<path d="M6 3h8l4 4v14H6V3Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M14 3v4h4M9 12h6M9 15.5h6" stroke="currentColor" stroke-width="1.3"/>',
    cal: '<rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.3"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M9 21h6M12 17v4" stroke="currentColor" stroke-width="1.3"/>',
    user: '<circle cx="12" cy="8.5" r="3.6" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M5 20c1.4-3.5 4-5 7-5s5.6 1.5 7 5" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    score: '<path d="M4 19h16M6 19v-6M11 19V8M16 19v-9" stroke="currentColor" stroke-width="1.3"/><path d="m5 7 5-3 5 2 4-3" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    replay: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M12 8v4.4l3 1.8" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    chart: '<path d="M4 20h16" stroke="currentColor" stroke-width="1.3"/><path d="m5 15 4-5 4 3 6-8" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    device: '<rect x="4" y="7" width="16" height="11" rx="2" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M8 7 9.6 4h4.8L16 7M12 15.5v-3M9.4 12.5h5.2" stroke="currentColor" stroke-width="1.3"/>',
    class: '<circle cx="9" cy="9" r="3" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M3.5 19c.9-3 3-4.4 5.5-4.4s4.6 1.4 5.5 4.4M16 6.2a3 3 0 0 1 0 5.6M17.5 19c-.2-1.6-.7-2.9-1.5-3.9" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    sys: '<circle cx="12" cy="12" r="3.1" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7" stroke="currentColor" stroke-width="1.3"/>',
    clock: '<circle cx="12" cy="12" r="8.6" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M12 7.4V12l3.2 2" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    bell: '<path d="M7 10a5 5 0 0 1 10 0c0 4 1.4 5.4 1.4 5.4H5.6S7 14 7 10Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M10.2 18.4a2 2 0 0 0 3.6 0" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    search: '<circle cx="11" cy="11" r="6.4" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.3"/>',
    shield: '<path d="M12 3l7 2.6v5.6c0 4.3-3 7.3-7 8.8-4-1.5-7-4.5-7-8.8V5.6L12 3Z" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    add: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.4"/>',
    download: '<path d="M12 4v10m0 0 4-4m-4 4-4-4M4 18h16" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    zoomIn: '<path d="M12 6v12M6 12h12" stroke="currentColor" stroke-width="1.3"/>',
    zoomOut: '<path d="M6 12h12" stroke="currentColor" stroke-width="1.3"/>',
    layers: '<path d="m12 3 8 4.4-8 4.4-8-4.4L12 3Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="m4 12.4 8 4.4 8-4.4" stroke="currentColor" fill="none" stroke-width="1.3"/>',
    alert: '<path d="M12 4 21 19.5H3L12 4Z" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M12 9.5v4M12 16.4v.1" stroke="currentColor" stroke-width="1.4"/>',
    info: '<circle cx="12" cy="12" r="8.6" stroke="currentColor" fill="none" stroke-width="1.3"/><path d="M12 11v5M12 8v.1" stroke="currentColor" stroke-width="1.4"/>'
  };

  var NAV = [
    { group: '体验入口', items: [
      { no: 'Q', id: 'quickstart', name: '培训考试体验', file: 'quickstart.html', icon: 'play' },
      { no: '01', id: 'login', name: '登录与候考', file: '01_login.html', icon: 'user' },
      { no: '00', id: 'index', name: '首页体验入口', file: '00_index.html', icon: 'dash' },
      { no: 'D', id: 'dashboard', name: '原功能导航目录', file: '00_dashboard.html', icon: 'dash' }
    ]},
    { group: '平台总览', items: [
      { no: '02', id: 'overview', name: '平台总览', file: '02_overview.html', icon: 'map' }
    ]},
    { group: '教学端 · 教师与学员', items: [
      { no: '03', id: 'course', name: '教材与课程', file: '03_course.html', icon: 'book' },
      { no: '04', id: 'teach', name: '演示控制台', file: '04_teach.html', icon: 'play' },
      { no: '05', id: 'train', name: '学员跟练', file: '05_train.html', icon: 'follow' },
      { no: '06', id: 'case', name: '想定案例库', file: '06_case.html', icon: 'case' },
      { no: '18', id: 'annotate', name: '分步讲解与标注', file: '18_annotate.html', icon: 'book' },
      { no: '19', id: 'sim', name: '态势推演与注入', file: '19_sim.html', icon: 'play' },
      { no: '20', id: 'mission', name: '任务规划与编组', file: '20_mission.html', icon: 'map' },
      { no: '21', id: 'command', name: '指令与复述确认', file: '21_command.html', icon: 'follow' },
      { no: '22', id: 'method', name: '方法论工具箱', file: '22_method.html', icon: 'case' },
      { no: '23', id: 'quiz', name: '随堂测评与作业', file: '23_quiz.html', icon: 'paper' },
      { no: '24', id: 'material', name: '讲义与材料生成', file: '24_material.html', icon: 'book' }
    ]},
    { group: '考核端 · 考试与判分', items: [
      { no: '07', id: 'bank', name: '题库管理', file: '07_bank.html', icon: 'bank' },
      { no: '08', id: 'paper', name: '组卷与试卷', file: '08_paper.html', icon: 'paper' },
      { no: '09', id: 'session', name: '考试场次', file: '09_session.html', icon: 'cal' },
      { no: '10', id: 'monitor', name: '考场监控', file: '10_monitor.html', icon: 'monitor' },
      { no: '11', id: 'exam', name: '考生操作台', file: '11_exam.html', icon: 'user' },
      { no: '12', id: 'score', name: '评分台', file: '12_score.html', icon: 'score' },
      { no: '13', id: 'replay', name: '复盘与档案', file: '13_replay.html', icon: 'replay' },
      { no: '25', id: 'engine', name: '推演引擎与编排', file: '25_engine.html', icon: 'sys' },
      { no: '26', id: 'intel', name: '情报研判与态势', file: '26_intel.html', icon: 'map' },
      { no: '27', id: 'pressure', name: '临机决断与时限', file: '27_pressure.html', icon: 'monitor' },
      { no: '28', id: 'evidence', name: '佐证包与证据链', file: '28_evidence.html', icon: 'replay' },
      { no: '29', id: 'appeal', name: '复核与申诉仲裁', file: '29_appeal.html', icon: 'score' },
      { no: '31', id: 'cert', name: '成绩发布与证书', file: '31_cert.html', icon: 'class' }
    ]},
    { group: '数据与保障', items: [
      { no: '14', id: 'analytics', name: '分析与画像', file: '14_analytics.html', icon: 'chart' },
      { no: '15', id: 'device', name: '设备与链路', file: '15_device.html', icon: 'device' },
      { no: '16', id: 'class', name: '班级与学员', file: '16_class.html', icon: 'class' },
      { no: '17', id: 'system', name: '系统管理', file: '17_system.html', icon: 'sys' },
      { no: '30', id: 'review', name: '讲评与错题本', file: '30_review.html', icon: 'chart' }
    ]}
  ];

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function svg(name, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" class="' + (cls || '') + '" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }

  /* ------------------------------- 外壳渲染 ------------------------------- */
  function renderShell() {
    var body = document.body;
    var pageId = body.getAttribute('data-page') || 'index';
    var env = body.getAttribute('data-env') || '教学沙箱 · 独立部署';
    var crumb = body.getAttribute('data-crumb') || '';
    var user = body.getAttribute('data-user') || '周立群';
    var post = body.getAttribute('data-post') || '教研管理员';
    var avatar = body.getAttribute('data-avatar') || '周';

    var side = document.getElementById('sidebar');
    if (side) {
      var groupsHtml = NAV.map(function (g) {
        var items = g.items.map(function (it) {
          return '<a class="nav-item' + (it.id === pageId ? ' active' : '') + '" href="' + it.file + '">' +
            svg(it.icon) + '<span>' + it.name + '</span><span class="nav-num">' + it.no + '</span></a>';
        }).join('');
        return '<div class="nav-group"><div class="nav-group-label">' + g.group + '</div>' + items + '</div>';
      }).join('');

      side.innerHTML =
        '<div class="brand"><div class="brand-mark">' +
          '<span class="brand-logo"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2.6 20.4 7v10L12 21.4 3.6 17V7L12 2.6Z" stroke="#8fb9a6" stroke-width="1.2"/><path d="M12 7.2 16.6 9.8v4.4L12 16.8 7.4 14.2V9.8L12 7.2Z" stroke="#e7efe9" stroke-width="1.1"/><circle cx="12" cy="12" r="1.4" fill="#e7efe9"/></svg></span>' +
          '<div><div class="brand-name">ERCCS · 训考</div>' +
          '<div class="brand-sub">Training &amp; Examination<br>Operations Console</div></div>' +
        '</div><span class="brand-ver">V1.0 · 教学 &amp; 考试双端</span></div>' +
        '<nav class="nav">' + groupsHtml + '</nav>' +
        '<div class="sidebar-foot">' +
          '<div class="role-switch"><span class="on">教师</span><span>考官</span><span>考生</span></div>' +
          '<div class="sidebar-user"><span class="avatar">' + avatar + '</span>' +
            '<div><div class="nm">' + user + '</div><div class="po">' + post + '</div></div>' +
            '<span style="margin-left:auto;color:rgba(255,255,255,.3);font-size:10px">切换</span>' +
          '</div>' +
        '</div>';
    }

    var top = document.getElementById('topbar');
    if (top) {
      top.innerHTML =
        '<span class="env-chip"><i class="dot"></i>' + env + '</span>' +
        (crumb ? '<span class="topbar-crumb">' + crumb + '</span>' : '') +
        '<div class="topbar-right">' +
          '<div class="clock"><span class="t" id="clockTime">--:--:--</span><span class="d" id="clockDate">统一时钟</span></div>' +
          '<button class="icon-btn" title="通知">' + svg('bell') + '</button>' +
          '<button class="icon-btn" title="审计">' + svg('shield') + '</button>' +
        '</div>';
      tickClock();
      setInterval(tickClock, 1000);
    }
  }

  function tickClock() {
    var t = document.getElementById('clockTime');
    var d = document.getElementById('clockDate');
    if (!t) return;
    var now = new Date();
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    t.textContent = p(now.getHours()) + ':' + p(now.getMinutes()) + ':' + p(now.getSeconds());
    d.textContent = now.getFullYear() + '-' + p(now.getMonth() + 1) + '-' + p(now.getDate()) + ' 周' + '日一二三四五六'[now.getDay()];
  }

  /* -------------------------------- 折线图 -------------------------------- */
  function lineChart(box) {
    var labels = (box.getAttribute('data-labels') || '').split(',');
    var seriesRaw = JSON.parse(box.getAttribute('data-series') || '[]');
    var H = +(box.getAttribute('data-h') || 190);
    var W = 760, pl = 34, pr = 10, pt = 12, pb = 24;
    var max = +(box.getAttribute('data-max') || 0);
    if (!max) {
      seriesRaw.forEach(function (s) { s.values.forEach(function (v) { if (v > max) max = v; }); });
      max = Math.ceil(max / 10) * 10 || 10;
    }
    var iw = W - pl - pr, ih = H - pt - pb;
    var xs = function (i) { return pl + (labels.length > 1 ? (iw * i) / (labels.length - 1) : iw / 2); };
    var ys = function (v) { return pt + ih - (v / max) * ih; };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" >';
    for (var g = 0; g <= 4; g++) {
      var gy = pt + (ih * g) / 4;
      out += '<line x1="' + pl + '" y1="' + gy + '" x2="' + (W - pr) + '" y2="' + gy + '" stroke="#eef0ea" stroke-width="1"/>';
      out += '<text x="' + (pl - 8) + '" y="' + (gy + 3.5) + '" font-size="9" fill="#98a29d" text-anchor="end">' + Math.round(max - (max * g) / 4) + '</text>';
    }
    labels.forEach(function (l, i) {
      out += '<text x="' + xs(i) + '" y="' + (H - 6) + '" font-size="9" fill="#98a29d" text-anchor="middle">' + l + '</text>';
    });
    seriesRaw.forEach(function (s) {
      var d = s.values.map(function (v, i) { return (i ? 'L' : 'M') + xs(i).toFixed(1) + ' ' + ys(v).toFixed(1); }).join(' ');
      if (s.fill) {
        out += '<path d="' + d + ' L' + xs(s.values.length - 1) + ' ' + (pt + ih) + ' L' + pl + ' ' + (pt + ih) + ' Z" fill="' + (s.color || '#14664f') + '" opacity=".07"/>';
      }
      out += '<path d="' + d + '" fill="none" stroke="' + (s.color || '#14664f') + '" stroke-width="1.7" stroke-linejoin="round"/>';
      s.values.forEach(function (v, i) {
        out += '<circle cx="' + xs(i) + '" cy="' + ys(v) + '" r="2.4" fill="#fff" stroke="' + (s.color || '#14664f') + '" stroke-width="1.4"/>';
      });
    });
    out += '</svg>';
    box.innerHTML = out;
  }

  /* --------------------------------- 雷达图 -------------------------------- */
  function radarChart(box) {
    var labels = (box.getAttribute('data-labels') || '').split(',');
    var values = (box.getAttribute('data-values') || '').split(',').map(Number);
    var compare = (box.getAttribute('data-compare') || '').split(',').filter(Boolean).map(Number);
    var S = +(box.getAttribute('data-size') || 300);
    var cx = S / 2, cy = S / 2 + 4, r = S / 2 - 52;
    var n = labels.length, out = '<svg viewBox="0 0 ' + S + ' ' + S + '">';
    var pt = function (i, ratio) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + Math.cos(a) * r * ratio, cy + Math.sin(a) * r * ratio];
    };
    [0.25, 0.5, 0.75, 1].forEach(function (rr) {
      var pts = labels.map(function (_, i) { var p = pt(i, rr); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      out += '<polygon points="' + pts + '" fill="none" stroke="#e9ece5" stroke-width="1"/>';
    });
    labels.forEach(function (_, i) {
      var p = pt(i, 1);
      out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#eef0ea" stroke-width="1"/>';
    });
    if (compare.length) {
      var cp = compare.map(function (v, i) { var p = pt(i, v / 100); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      out += '<polygon points="' + cp + '" fill="none" stroke="#a9b4ac" stroke-width="1.2" stroke-dasharray="3 3"/>';
    }
    var vp = values.map(function (v, i) { var p = pt(i, v / 100); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    out += '<polygon points="' + vp + '" fill="#14664f" fill-opacity=".13" stroke="#14664f" stroke-width="1.6"/>';
    values.forEach(function (v, i) {
      var p = pt(i, v / 100);
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fff" stroke="#14664f" stroke-width="1.5"/>';
    });
    labels.forEach(function (l, i) {
      var p = pt(i, 1.19);
      var anchor = Math.abs(p[0] - cx) < 6 ? 'middle' : (p[0] > cx ? 'start' : 'end');
      out += '<text x="' + p[0] + '" y="' + (p[1] + 3) + '" font-size="10" fill="#3d4a45" text-anchor="' + anchor + '">' + l + '</text>';
    });
    out += '</svg>';
    box.innerHTML = out;
  }

  /* --------------------------------- 环形图 -------------------------------- */
  function donutChart(box) {
    var parts = (box.getAttribute('data-parts') || '').split(',').map(Number);
    var colors = (box.getAttribute('data-colors') || '#14664f,#c2410c,#a4640a,#cfd8d0').split(',');
    var S = 168, r = 62, ccx = S / 2, ccy = S / 2, C = 2 * Math.PI * r;
    var total = parts.reduce(function (a, b) { return a + b; }, 0) || 1;
    var out = '<svg viewBox="0 0 ' + S + ' ' + S + '" style="max-width:' + S + 'px;margin:0 auto">';
    out += '<circle cx="' + ccx + '" cy="' + ccy + '" r="' + r + '" fill="none" stroke="#f0f2ec" stroke-width="13"/>';
    var acc = 0;
    parts.forEach(function (v, i) {
      var len = (v / total) * C;
      out += '<circle cx="' + ccx + '" cy="' + ccy + '" r="' + r + '" fill="none" stroke="' + (colors[i] || '#ccc') + '" stroke-width="13" ' +
        'stroke-dasharray="' + (len - 2) + ' ' + (C - len + 2) + '" stroke-dashoffset="' + (-acc) + '" ' +
        'transform="rotate(-90 ' + ccx + ' ' + ccy + ')" stroke-linecap="butt"/>';
      acc += len;
    });
    var big = box.getAttribute('data-center') || '';
    if (big) {
      out += '<text x="' + ccx + '" y="' + (ccy + 2) + '" text-anchor="middle" font-size="23" font-weight="500" fill="#101a17">' + big + '</text>';
      var sub = box.getAttribute('data-sub') || '';
      if (sub) out += '<text x="' + ccx + '" y="' + (ccy + 20) + '" text-anchor="middle" font-size="9.5" fill="#98a29d">' + sub + '</text>';
    }
    out += '</svg>';
    box.innerHTML = out;
  }

  /* ---------------------------------- 地图 --------------------------------- */
  function mapSVG(opts) {
    var o = opts || {};
    var W = 1000, H = 560;
    var s = [];
    s.push('<defs>' +
      '<linearGradient id="waterG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e5ee"/><stop offset="1" stop-color="#c3d8e6"/></linearGradient>' +
      '<radialGradient id="fireG"><stop offset="0" stop-color="#c2410c" stop-opacity=".34"/><stop offset="1" stop-color="#c2410c" stop-opacity="0"/></radialGradient>' +
      '<marker id="arrow" markerWidth="9" markerHeight="9" refX="6.5" refY="4.5" orient="auto"><path d="M0 0 9 4.5 0 9Z" fill="#14664f"/></marker>' +
      '<pattern id="farm" width="9" height="9" patternTransform="rotate(30)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="9" stroke="#dfe5d0" stroke-width="1.4"/></pattern>' +
      '<pattern id="forest" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#cfdcbd"/><circle cx="5.5" cy="5" r="1" fill="#d7e2c7"/></pattern>' +
      '</defs>');
    s.push('<rect width="' + W + '" height="' + H + '" fill="#f3f5ee"/>');

    /* 林地与农田肌理 */
    s.push('<path d="M96 168 Q150 112 246 118 Q330 122 372 168 Q402 214 340 244 Q250 268 168 240 Q104 214 96 168 Z" fill="#e8eedb"/>');
    s.push('<path d="M96 168 Q150 112 246 118 Q330 122 372 168 Q402 214 340 244 Q250 268 168 240 Q104 214 96 168 Z" fill="url(#forest)" opacity=".55"/>');
    s.push('<path d="M600 150 Q680 104 782 122 Q872 138 890 196 Q902 250 812 268 Q700 280 630 236 Q580 198 600 150 Z" fill="#e9efdd"/>');
    s.push('<path d="M600 150 Q680 104 782 122 Q872 138 890 196 Q902 250 812 268 Q700 280 630 236 Q580 198 600 150 Z" fill="url(#forest)" opacity=".5"/>');
    s.push('<path d="M112 372 Q170 340 246 352 Q310 364 322 400 Q326 436 254 446 Q168 452 124 424 Q98 402 112 372 Z" fill="#e6eddb"/>');
    s.push('<path d="M470 322 L556 306 L592 334 L566 372 L488 374 L452 348 Z" fill="url(#farm)" opacity=".75"/>');
    s.push('<path d="M700 330 L782 318 L812 346 L790 380 L712 382 L682 354 Z" fill="url(#farm)" opacity=".6"/>');

    /* 等高线 */
    ['M148 196 Q222 168 300 186 T452 172',
     'M126 230 Q208 202 296 220 T448 210',
     'M648 178 Q730 152 820 172 T928 168',
     'M566 400 Q660 372 754 392 T916 386'].forEach(function (d) {
      s.push('<path d="' + d + '" fill="none" stroke="#dae1cc" stroke-width="1"/>');
    });

    /* 山体 */
    s.push('<path d="M186 246 L238 178 L290 246 Z" fill="#dfe7d2"/>');
    s.push('<path d="M262 250 L312 194 L364 250 Z" fill="#e3ebd8"/>');
    s.push('<path d="M694 214 L748 156 L802 214 Z" fill="#e1e9d4"/>');

    /* 水系：河道 + 水库 */
    s.push('<path d="M36 96 C142 132 196 110 286 146 C372 180 424 162 512 190 C600 218 676 202 776 228 C836 244 880 240 926 250" fill="none" stroke="#cddfea" stroke-width="9" stroke-linecap="round"/>');
    s.push('<path d="M36 96 C142 132 196 110 286 146 C372 180 424 162 512 190 C600 218 676 202 776 228 C836 244 880 240 926 250" fill="none" stroke="#e4eff6" stroke-width="4" stroke-linecap="round"/>');
    s.push('<path d="M0 402 C96 384 152 424 238 416 C320 408 356 452 440 446 C520 440 556 482 640 476 C726 470 782 496 878 490 L1000 486 L1000 560 L0 560 Z" fill="url(#waterG)"/>');
    s.push('<path d="M0 402 C96 384 152 424 238 416 C320 408 356 452 440 446 C520 440 556 482 640 476 C726 470 782 496 878 490 L1000 486" fill="none" stroke="#aec9dc" stroke-width="1"/>');
    s.push('<path d="M404 372 Q470 356 540 374 Q556 396 528 408 Q452 416 406 402 Z" fill="#cfe1ec" stroke="#aec9dc" stroke-width=".8"/>');

    /* 道路 */
    function road(d, w) {
      return '<path d="' + d + '" fill="none" stroke="#d6dccb" stroke-width="' + w + '"/>' +
             '<path d="' + d + '" fill="none" stroke="#fcfdf8" stroke-width="' + (w - 1.8) + '"/>';
    }
    s.push(road('M64 330 C170 306 258 322 336 316 C428 308 502 300 566 296 C660 290 734 300 806 306 C880 312 940 300 986 292', 4.2));
    s.push(road('M336 316 C356 254 386 200 430 158 C452 138 476 122 502 108', 3));
    s.push(road('M566 296 C598 344 646 378 700 398 C752 418 800 420 846 418', 2.4));

    /* 县域界线 */
    s.push('<path d="M58 244 Q118 118 282 94 Q462 66 622 102 Q800 140 930 238 Q964 338 906 450 Q760 500 560 494 Q330 486 166 446 Q78 400 58 244 Z" fill="none" stroke="#b4bfa7" stroke-width="1.4" stroke-dasharray="8 5" opacity=".9"/>');

    /* 地名 */
    [[318, 340, '松岭镇', 11.5, '#3f4d45', 600], [618, 264, '青山屯', 10.5, '#55635a', 500],
     [206, 214, '七道梁', 10, '#66746b', 400], [744, 372, '南岔河', 10, '#66746b', 400],
     [486, 164, '老鹰嘴', 10, '#66746b', 400], [880, 296, '桦树沟', 10, '#66746b', 400],
     [150, 400, '红岭子', 10, '#66746b', 400], [452, 396, '岔河水库', 9.5, '#5d7b8c', 400]].forEach(function (l) {
      s.push('<text x="' + l[0] + '" y="' + l[1] + '" font-size="' + l[3] + '" fill="' + l[4] + '" font-weight="' + l[5] + '" letter-spacing=".05em">' + l[2] + '</text>');
    });

    /* 火场 */
    s.push('<ellipse cx="404" cy="252" rx="96" ry="70" fill="url(#fireG)"/>');
    if (!o.noFire) {
      s.push('<path d="M352 240 Q384 208 436 220 Q474 230 464 260 Q448 292 396 288 Q356 282 352 240 Z" fill="#f4dccd" stroke="#deb195" stroke-width="1"/>');
      s.push('<path d="M362 244 Q386 220 424 226 Q452 232 458 248" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="round" stroke-dasharray="11 6"/>');
      s.push('<path d="M372 272 Q404 286 442 272" fill="none" stroke="#d9541a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="7 5"/>');
      /* 烟羽 */
      s.push('<path d="M424 224 C476 186 528 172 588 164" fill="none" stroke="#c9bcae" stroke-width="16" stroke-linecap="round" opacity=".18"/>');
      s.push('<path d="M436 210 C490 178 540 168 596 158" fill="none" stroke="#c9bcae" stroke-width="9" stroke-linecap="round" opacity=".14"/>');
      s.push('<circle cx="404" cy="252" r="7" fill="#c2410c" opacity=".2" class="pulse"/>');
      s.push('<circle cx="404" cy="252" r="4.4" fill="#b23a0a"/>');
      s.push('<g><rect x="374" y="196" width="72" height="17" rx="3" fill="#fff" opacity=".94" stroke="#e6d3c4"/>' +
        '<text x="410" y="208" font-size="9.5" fill="#a2350e" text-anchor="middle" font-weight="600">火点 A · 3.2 ha</text></g>');
    }

    /* 撤离路线 */
    s.push('<path d="M420 290 C464 326 508 348 548 364 C578 376 596 392 612 408" fill="none" stroke="#14664f" stroke-width="1.9" stroke-dasharray="6 4" marker-end="url(#arrow)"/>');
    s.push('<rect x="608" y="408" width="10" height="10" rx="1.5" fill="#14664f"/>');
    s.push('<g><rect x="622" y="406" width="104" height="15" rx="2.5" fill="#fff" opacity=".92"/><text x="626" y="417" font-size="9" fill="#14664f">避险安置点 · 300 人</text></g>');

    /* 无人机 */
    if (!o.noDrone) {
      s.push('<path d="M296 322 C328 272 366 250 406 248 C458 244 496 254 522 264" fill="none" stroke="#1d5f9e" stroke-width="1.4" stroke-dasharray="5 4" opacity=".8"/>');
      [[350, 276], [400, 250], [462, 244], [516, 262]].forEach(function (p) {
        s.push('<rect x="' + (p[0] - 3.4) + '" y="' + (p[1] - 3.4) + '" width="6.8" height="6.8" fill="#fff" stroke="#1d5f9e" stroke-width="1.2" transform="rotate(45 ' + p[0] + ' ' + p[1] + ')"/>');
      });
      s.push(droneIcon(296, 322));
      s.push(droneIcon(516, 264, '#4a7fb0'));
      s.push('<g><rect x="252" y="336" width="86" height="15" rx="2.5" fill="#fff" opacity=".9"/><text x="256" y="347" font-size="9" fill="#1d5f9e">UAV-02 · 120m</text></g>');
      s.push('<g><rect x="506" y="276" width="76" height="15" rx="2.5" fill="#fff" opacity=".9"/><text x="510" y="287" font-size="9" fill="#557ea6">UAV-05 · 90m</text></g>');
    }

    /* 地面队伍 */
    if (!o.noTeam) {
      [[264, 358, '1', '森防 1 中队'], [452, 366, '2', '供水 2 班'], [664, 344, '3', '医疗组']].forEach(function (t) {
        s.push('<g><rect x="' + (t[0] - 10) + '" y="' + (t[1] - 10) + '" width="20" height="20" rx="4" fill="#12352c" stroke="#fff" stroke-width="1.4"/>' +
          '<text x="' + t[0] + '" y="' + (t[1] + 3.4) + '" font-size="9.5" fill="#e9f1ec" text-anchor="middle" font-weight="600">' + t[2] + '</text>' +
          '<text x="' + (t[0] + 15) + '" y="' + (t[1] + 3) + '" font-size="9" fill="#3d4a45">' + t[3] + '</text></g>');
      });
    }

    /* 指北针 */
    s.push('<g opacity=".7" transform="translate(944,96)"><path d="M0 12 V-12" stroke="#8b9a92" stroke-width="1"/><path d="M0 -14 -4.5 -5 H4.5 Z" fill="#8b9a92"/><text y="26" font-size="9" fill="#8b9a92" text-anchor="middle">N</text></g>');

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice">' + s.join('') + '</svg>';
  }

  function droneIcon(x, y, color) {
    color = color || '#1d5f9e';
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<circle r="10" fill="#fff" stroke="' + color + '" stroke-width="1.3"/>' +
      '<path d="M-5 0h10M0 -5v10" stroke="' + color + '" stroke-width="1.2"/>' +
      '<circle cx="-5" cy="-5" r="1.7" fill="' + color + '"/><circle cx="5" cy="-5" r="1.7" fill="' + color + '"/>' +
      '<circle cx="-5" cy="5" r="1.7" fill="' + color + '"/><circle cx="5" cy="5" r="1.7" fill="' + color + '"/></g>';
  }

  function renderMaps() {
    document.querySelectorAll('[data-map]').forEach(function (box) {
      box.innerHTML = mapSVG({
        small: box.getAttribute('data-map') === 'small',
        noFire: box.hasAttribute('data-no-fire'),
        noTeam: box.hasAttribute('data-no-team'),
        noDrone: box.hasAttribute('data-no-drone')
      });
    });
  }

  /* ------------------------------- 交互绑定 -------------------------------- */
  function bindUI() {
    /* 标签页 */
    document.querySelectorAll('.tabs').forEach(function (tabs) {
      tabs.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-tab]');
        if (!a) return;
        tabs.querySelectorAll('a').forEach(function (x) { x.classList.remove('on'); });
        a.classList.add('on');
        var scope = document.querySelector(a.getAttribute('data-scope') || '.page') || document;
        scope.querySelectorAll('[data-pane]').forEach(function (p) {
          p.style.display = p.getAttribute('data-pane') === a.getAttribute('data-tab') ? '' : 'none';
        });
      });
    });

    /* 分段控件 */
    document.querySelectorAll('.seg').forEach(function (seg) {
      seg.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      });
    });

    /* 筛选胶囊 */
    document.querySelectorAll('.chips').forEach(function (c) {
      c.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        c.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        chip.classList.add('on');
      });
    });

    /* 表格行选中 */
    document.querySelectorAll('table.tb').forEach(function (t) {
      t.addEventListener('click', function (e) {
        var tr = e.target.closest('tbody tr');
        if (!tr || e.target.closest('a,button')) return;
        t.querySelectorAll('tbody tr').forEach(function (x) { x.classList.remove('sel'); });
        tr.classList.add('sel');
      });
    });

    /* 弹窗 */
    document.querySelectorAll('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = document.getElementById(b.getAttribute('data-open'));
        if (m) m.classList.add('on');
      });
    });
    document.querySelectorAll('.overlay').forEach(function (ov) {
      ov.addEventListener('click', function (e) {
        if (e.target === ov || e.target.closest('[data-close]')) ov.classList.remove('on');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') document.querySelectorAll('.overlay.on').forEach(function (o) { o.classList.remove('on'); });
    });

    /* 演示步骤联动 */
    var stepTitle = document.getElementById('stepTitle');
    if (stepTitle) {
      var STEP = {
        '1': ['接警定级与首批起飞', '知识点 K04-02 · 时限 5 分钟', '5W1H+D 七要素齐备后下达首批起飞；限时 300 秒，超时即触发否决提示。', '强调：先说“何事、何地、何时”，再说兵力与频点。'],
        '2': ['多源情报融合与置信度标注', '知识点 K04-05 · CPC 三级', '航拍、地面报、群众报三源比对；标注 Level A/B/C 并写明复核要求。', '常见错误：把群众报直接当 A 级使用。'],
        '3': ['火线走向与兵力前置', '知识点 K05-03 · TIDE', '按 30min／2h／6h 三时段推演，给出兵力前置位置与撤离触发条件。', '易错点：只给结论不给时间窗。'],
        '4': ['电量 20% 与新火头取舍', '知识点 K08-02 · 优先级矩阵', '以“人员安全—阻止蔓延—保护设施”为序，明示放弃与替代方案。', '必须口述取舍理由，不得含糊。'],
        '5': ['复盘与内业文书生成', '知识点 K10-01 · 文书七要素', '火情报告、处置记录、兵力消耗三类文书自动成稿并人工校核。', '文书时间线须与教学时间轴一致。']
      };
      document.querySelectorAll('.step[data-step]').forEach(function (st) {
        st.addEventListener('click', function () {
          document.querySelectorAll('.step[data-step]').forEach(function (x) { x.classList.remove('on'); });
          st.classList.add('on');
          var d = STEP[st.getAttribute('data-step')];
          if (!d) return;
          stepTitle.textContent = d[0];
          var kp = document.getElementById('stepKp');
          if (kp) kp.textContent = d[1];
          var tx = document.getElementById('stepText');
          if (tx) tx.textContent = d[2];
          var nt = document.getElementById('stepNote');
          if (nt) nt.textContent = d[3];
        });
      });
    }

    /* 考试倒计时 */
    var timer = document.getElementById('examTimer');
    if (timer) {
      var left = (+timer.getAttribute('data-min') || 25) * 60;
      var fmt = function (s) {
        var m = Math.floor(s / 60), ss = s % 60;
        return (m < 10 ? '0' + m : m) + ':' + (ss < 10 ? '0' + ss : ss);
      };
      timer.textContent = fmt(left);
      setInterval(function () {
        left = Math.max(0, left - 1);
        timer.textContent = fmt(left);
        if (left <= 300) timer.classList.add('warn');
      }, 1000);
    }

    /* 字数统计 */
    document.querySelectorAll('[data-count]').forEach(function (ta) {
      var out = document.getElementById(ta.getAttribute('data-count'));
      var upd = function () { if (out) out.textContent = ta.value.length; };
      ta.addEventListener('input', upd); upd();
    });

    /* 角色切换（演示用，仅切换高亮） */
    document.querySelectorAll('.role-switch span').forEach(function (s) {
      s.addEventListener('click', function () {
        s.parentNode.querySelectorAll('span').forEach(function (x) { x.classList.remove('on'); });
        s.classList.add('on');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderShell();
    document.querySelectorAll('[data-chart="line"]').forEach(lineChart);
    document.querySelectorAll('[data-chart="radar"]').forEach(radarChart);
    document.querySelectorAll('[data-chart="donut"]').forEach(donutChart);
    renderMaps();
    bindUI();

    if (location.search.indexOf('dbg') > -1) {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;left:0;bottom:0;z-index:999;background:#000;color:#7CFC00;font:16px monospace;padding:4px 8px';
      var parts = [];
      document.querySelectorAll('.page > *').forEach(function (n) {
        parts.push(n.className.split(' ')[0] + ':' + Math.round(n.getBoundingClientRect().height));
      });
      d.textContent = 'H=' + document.documentElement.scrollHeight + ' | ' + parts.join(' ');
      document.body.appendChild(d);
    }
  });

  window.ERCCS = { icon: svg, mapSVG: mapSVG };
})();

