// CAMP BASE 共通スクリプト：メニュー開閉・出発日メモ・季節の話題・トースト
(function () {
  "use strict";

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      return null;
    }
    return null;
  }

  // ---------- トースト ----------
  var toastTimer = null;
  window.cbToast = function (message) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2600);
  };
  window.cbStore = store;

  // ---------- メニュー ----------
  function initMenu() {
    var btn = document.getElementById("menuBtn");
    var nav = document.getElementById("siteNav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "閉じる" : "メニュー";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "メニュー";
      }
    });
  }

  // ---------- 出発日メモ（トップページ） ----------
  var TRIP_KEY = "campbase_trip_date";

  function todoFor(days) {
    if (days > 14) {
      return [
        "キャンプ場の予約内容とキャンセル規定（何日前から料金が発生するか）を確認",
        "道具を借りるならレンタルを予約（連休は早めに埋まります）",
        "持ち物リストで、足りない道具を洗い出す"
      ];
    }
    if (days > 7) {
      return [
        "道具を一度広げて、テントのポール・ペグの本数・ランタンの電池を点検",
        "買い足すものを決めて注文（届くまでの日数に注意）",
        "子どもの着替えと防寒着のサイズを確認"
      ];
    }
    if (days > 3) {
      return [
        "週間予報でキャンプ場の最低気温を確認（平地より低いことが多い）",
        "雨予報なら行くかどうかの判断日を家族で決めておく",
        "持ち物リストを季節・人数に合わせて仕上げる"
      ];
    }
    if (days > 1) {
      return [
        "食材の買い出しリストを作る（初日の夜は子どもが確実に食べる定番を1品）",
        "モバイルバッテリー・ランタンを充電",
        "保冷剤・凍らせたペットボトルを冷凍庫へ"
      ];
    }
    if (days === 1) {
      return [
        "肉や野菜は家で切って保存袋へ",
        "車には「テント→寝具→キッチン」の順で、最初に使う物が手前に来るよう積む",
        "当日の朝はチェックイン時間から逆算して出発時刻を決める"
      ];
    }
    if (days === 0) {
      return [
        "到着したら最初にトイレと炊事場の場所を子どもと一緒に確認",
        "設営中は子どもの居場所（レジャーシート）を先に作る",
        "16時を過ぎたら長袖を1枚着せる"
      ];
    }
    if (days >= -3) {
      return [
        "テント・タープは濡れていなくても一度広げて乾かす",
        "クーラーボックスを洗って開けたまま乾燥",
        "困ったこと・足りなかったものを持ち物リストに追加しておく"
      ];
    }
    return null;
  }

  function initTrip() {
    var box = document.getElementById("tripBox");
    if (!box) return;
    var input = document.getElementById("tripDate");
    var status = document.getElementById("tripStatus");
    var clearBtn = document.getElementById("tripClear");

    function render() {
      var saved = store(TRIP_KEY);
      if (!saved) {
        status.innerHTML =
          '<p class="note" style="margin:0">日付を入れると、出発までの残り日数と「今やっておくこと」が表示されます。このブラウザにだけ保存されます。</p>';
        clearBtn.hidden = true;
        return;
      }
      input.value = saved;
      clearBtn.hidden = false;
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      var trip = new Date(saved + "T00:00:00");
      var days = Math.round((trip - today) / 86400000);
      var todos = todoFor(days);
      var head;
      if (days > 0) head = '出発まであと <span class="num trip-count">' + days + "</span> 日";
      else if (days === 0) head = "今日が出発日です。いってらっしゃい。";
      else if (todos) head = "おかえりなさい。帰ってから3日以内にやること";
      else head = "前回のキャンプから " + -days + " 日。次の予定を入れてみませんか。";

      var html = '<p style="margin:0;font-weight:700">' + head + "</p>";
      if (todos) {
        html += '<ul class="trip-todo">' + todos.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
      }
      status.innerHTML = html;
    }

    input.addEventListener("change", function () {
      if (input.value) store(TRIP_KEY, input.value);
      render();
    });
    clearBtn.addEventListener("click", function () {
      store(TRIP_KEY, null);
      input.value = "";
      render();
    });
    render();
  }

  // ---------- 季節の話題（トップページ） ----------
  var SEASONS = [
    {
      months: [12, 1, 2],
      name: "冬（12〜2月）",
      title: "子連れの冬キャンプは「電源サイト」か「コテージ」から",
      image: "image/step2/step2-10.jpg",
      points: [
        "夜は氷点下になるキャンプ場も多く、寝袋の「快適使用温度」が最低気温より低いものが必要です",
        "地面からの冷えが一番こたえます。マットは2枚重ね（銀マット＋インフレーター）が定番",
        "テント内でのストーブ・炭火は一酸化炭素中毒の危険があります。子連れなら電源サイトの電気毛布が安全"
      ],
      link: { href: "gear.html#sleep", text: "寝袋とマットの選び方を見る" }
    },
    {
      months: [3, 4, 5],
      name: "春（3〜5月）",
      title: "昼は半袖、夜は冬。春キャンプは寒暖差に備える",
      image: "image/step1/step1-6.jpg",
      points: [
        "標高の高いキャンプ場では、5月でも朝方は5℃前後まで下がることがあります",
        "ゴールデンウィークは予約が早く埋まります。2〜3か月前には動き出すのが安心",
        "花粉や黄砂が気になる家族は、前室の広いテントだと荷物を外に出しっぱなしにせずに済みます"
      ],
      link: { href: "first-camp.html#plan", text: "最初に決める3つのことを見る" }
    },
    {
      months: [6, 7, 8],
      name: "夏（6〜8月）",
      title: "夏は「標高」と「川」でキャンプ場を選ぶ",
      image: "image/step4/step4-6.jpg",
      points: [
        "平地のキャンプ場は夜も25℃を下回らず寝苦しいことがあります。標高800m以上だとかなり楽になります",
        "川遊びは浅瀬でもライフジャケットを。上流の雨で急に増水することがあります",
        "日中は熱中症対策を最優先に。タープの日陰と、凍らせたペットボトルが活躍します"
      ],
      link: { href: "safety.html", text: "子どもの安全ルールを見る" }
    },
    {
      months: [9, 10, 11],
      name: "秋（9〜11月）",
      title: "虫が減って焚き火が気持ちいい、デビューにちょうどいい季節",
      image: "image/step1/step1-10.jpg",
      points: [
        "夏より虫が少なく、初めての子連れキャンプに向いた時期です",
        "日が短くなります。16時には設営を終えて、明るいうちに夕食の準備を",
        "10月後半からは夜の冷え込みが一気に厳しくなります。冬用の寝袋か電源サイトを検討"
      ],
      link: { href: "enjoy.html", text: "焚き火料理と遊びを見る" }
    }
  ];

  function initSeason() {
    var root = document.getElementById("seasonRoot");
    if (!root) return;
    var m = new Date().getMonth() + 1;
    var s = SEASONS.filter(function (x) { return x.months.indexOf(m) !== -1; })[0];
    root.innerHTML =
      '<div class="season-box">' +
      '<img src="' + s.image + '" alt="" loading="lazy" />' +
      '<div class="season-body">' +
      '<p class="season-name">いまの季節：' + s.name + "</p>" +
      '<h3 style="font-size:1.15rem;margin:4px 0 10px">' + s.title + "</h3>" +
      '<ul class="check-list">' + s.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
      '<a class="btn is-ghost is-small" href="' + s.link.href + '">' + s.link.text + "</a>" +
      "</div></div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    initTrip();
    initSeason();
  });
})();
