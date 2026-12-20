// CAMP BASE 持ち物リスト
// 条件: ages（いずれかの年齢を選んだとき表示）, seasons（その季節のみ）, noDay（日帰りでは不要）, rent（レンタル対象）
(function () {
  "use strict";

  var CATS = [
    { id: "site", name: "テント・サイト" },
    { id: "sleep", name: "寝る" },
    { id: "cook", name: "料理・食事" },
    { id: "light", name: "明かり・電源" },
    { id: "wear", name: "服" },
    { id: "care", name: "衛生・救急" },
    { id: "kids", name: "子ども" },
    { id: "play", name: "遊び" },
    { id: "misc", name: "その他" },
    { id: "custom", name: "わが家で追加" }
  ];

  var ITEMS = [
    { id: "tent", cat: "site", label: "テント（ポール・ペグ・ロープ込み）", noDay: true, rent: true },
    { id: "groundsheet", cat: "site", label: "グランドシート", note: "テントの底の汚れと浸水を防ぐ", noDay: true, rent: true },
    { id: "tarp", cat: "site", label: "タープ", note: "日よけと雨よけ", rent: true },
    { id: "hammer", cat: "site", label: "ペグハンマー・予備のペグ", note: "付属のペグは硬い地面で曲がりやすい" },
    { id: "leisure", cat: "site", label: "大きめのレジャーシート", note: "設営中の子どもの居場所に" },
    { id: "table", cat: "site", label: "テーブル", rent: true },
    { id: "chair", cat: "site", label: "チェア（人数分）", rent: true },
    { id: "kidschair", cat: "site", label: "キッズチェア", ages: ["baby", "kid"] },

    { id: "sleeping", cat: "sleep", label: "寝袋（人数分）", note: "快適使用温度が最低気温以下のもの", noDay: true, rent: true },
    { id: "mat", cat: "sleep", label: "マット（人数分）", noDay: true, rent: true },
    { id: "mat2", cat: "sleep", label: "2枚目のマット・銀マット", note: "冬は地面からの冷えが一番こたえる", noDay: true, seasons: ["winter"] },
    { id: "pillow", cat: "sleep", label: "枕（タオルを丸めても可）", noDay: true },
    { id: "blanket", cat: "sleep", label: "ブランケット・毛布", noDay: true, seasons: ["mild", "winter"] },
    { id: "ebl", cat: "sleep", label: "電気毛布・防雨型の延長コード", note: "電源サイトの場合", noDay: true, seasons: ["winter"] },
    { id: "sleeper", cat: "sleep", label: "スリーパー・おくるみ", noDay: true, ages: ["baby"] },
    { id: "favorite", cat: "sleep", label: "いつも寝るときのぬいぐるみ・タオル", note: "慣れない場所でも寝つきやすい", noDay: true, ages: ["baby", "kid"] },

    { id: "stove", cat: "cook", label: "バーナー・コンロ＋ガス缶", rent: true },
    { id: "lighter", cat: "cook", label: "ライター・着火ライター" },
    { id: "pan", cat: "cook", label: "鍋・フライパン", rent: true },
    { id: "knife", cat: "cook", label: "包丁・まな板・トング（生肉用と分ける）" },
    { id: "dishes", cat: "cook", label: "食器・はし・スプーン（割れないもの）" },
    { id: "cooler", cat: "cook", label: "クーラーボックス・保冷剤", rent: true },
    { id: "water", cat: "cook", label: "飲み水・ウォータージャグ" },
    { id: "seasoning", cat: "cook", label: "調味料（小分けにして）" },
    { id: "wash", cat: "cook", label: "スポンジ・洗剤・ふきん" },
    { id: "trash", cat: "cook", label: "ゴミ袋（分別用に多め）" },
    { id: "paper", cat: "cook", label: "キッチンペーパー・ウェットティッシュ" },
    { id: "fire", cat: "cook", label: "焚き火台・薪・着火剤・耐熱グローブ", rent: true },
    { id: "babyfood", cat: "cook", label: "ベビーフード・ミルク・哺乳瓶", ages: ["baby"] },
    { id: "kidsdish", cat: "cook", label: "子ども用の食器・ふたつきのマグ", ages: ["baby", "kid"] },
    { id: "boxlid", cat: "cook", label: "ふたつきの収納ボックス", note: "食材をカラスや動物から守る" },

    { id: "lantern", cat: "light", label: "メインのランタン（LED）", rent: true },
    { id: "headlight", cat: "light", label: "ヘッドライト（大人の人数分）", note: "両手が空く", noDay: true },
    { id: "kidslight", cat: "light", label: "子ども用の小さなライト", noDay: true, ages: ["kid", "school"] },
    { id: "battery", cat: "light", label: "モバイルバッテリー・予備の電池" },

    { id: "change", cat: "wear", label: "着替え", note: "大人は1セット、子どもは泊数＋2セット（小さい子は3〜4セット）" },
    { id: "warm", cat: "wear", label: "長袖の上着", note: "夏でも夜と朝は冷える", seasons: ["summer"] },
    { id: "fleece", cat: "wear", label: "防寒着（フリース・ダウン）", seasons: ["mild", "winter"] },
    { id: "winterwear", cat: "wear", label: "ニット帽・手袋・厚手の靴下", seasons: ["winter"] },
    { id: "rain", cat: "wear", label: "レインウェア" },
    { id: "shoes", cat: "wear", label: "予備の靴・サンダル" },
    { id: "hat", cat: "wear", label: "帽子（目立つ色だと見つけやすい）", seasons: ["mild", "summer"] },
    { id: "swim", cat: "wear", label: "水着・ラッシュガード・マリンシューズ", seasons: ["summer"] },
    { id: "wetbag", cat: "wear", label: "濡れた服・汚れた服を入れる袋" },

    { id: "firstaid", cat: "care", label: "救急セット（絆創膏・消毒・とげ抜き・常備薬）" },
    { id: "bug", cat: "care", label: "虫よけ・かゆみ止め", note: "子どもの年齢に合うもの", seasons: ["mild", "summer"] },
    { id: "sunscreen", cat: "care", label: "日焼け止め", seasons: ["mild", "summer"] },
    { id: "towel", cat: "care", label: "タオル・バスタオル" },
    { id: "toiletpaper", cat: "care", label: "トイレットペーパー（小さめ1ロール）", note: "トイレで切れていることがある" },
    { id: "bath", cat: "care", label: "歯ブラシ・お風呂セット", noDay: true },
    { id: "insurance", cat: "care", label: "保険証・子どもの医療証" },
    { id: "cooling", cat: "care", label: "凍らせたペットボトル・冷却シート", seasons: ["summer"] },

    { id: "diaper", cat: "kids", label: "おむつ（多め）・おしりふき・におわない袋", ages: ["baby"] },
    { id: "carrier", cat: "kids", label: "抱っこひも", ages: ["baby"] },
    { id: "contact", cat: "kids", label: "保護者の名前と電話番号を書いたカード", ages: ["kid", "school"] },
    { id: "lifejacket", cat: "kids", label: "ライフジャケット", note: "水辺で遊ぶなら", ages: ["kid", "school"], seasons: ["summer"] },
    { id: "gloves", cat: "kids", label: "子ども用の軍手", ages: ["school"] },

    { id: "bubbles", cat: "play", label: "シャボン玉・お絵かき帳", note: "設営中の待ち時間に", ages: ["baby", "kid"] },
    { id: "bugnet", cat: "play", label: "虫取り網・虫かご", ages: ["kid", "school"], seasons: ["mild", "summer"] },
    { id: "cards", cat: "play", label: "トランプ・カードゲーム", note: "雨の日と寝る前に" },
    { id: "ball", cat: "play", label: "ボール・フリスビー・モルック", ages: ["school"] },
    { id: "starmap", cat: "play", label: "星座早見盤（またはアプリ）", noDay: true, ages: ["school"] },

    { id: "reserve", cat: "misc", label: "予約の確認メール・予約番号" },
    { id: "cash", cat: "misc", label: "現金（薪・氷・入浴料）" },
    { id: "worksglove", cat: "misc", label: "軍手" },
    { id: "rentcheck", cat: "misc", label: "レンタル品の内容と受け取り時間", note: "設営付きかどうかも確認", gearRent: true }
  ];

  var KEY = "campbase_checklist_v2";
  var state = {
    settings: { ages: ["kid"], season: "mild", stay: "one", gear: "own" },
    checked: {},
    hidden: {},
    custom: []
  };

  var saved = window.cbStore ? window.cbStore(KEY) : null;
  if (saved && saved.settings) {
    state.settings = Object.assign(state.settings, saved.settings);
    state.checked = saved.checked || {};
    state.hidden = saved.hidden || {};
    state.custom = saved.custom || [];
  }

  function save() {
    if (window.cbStore) window.cbStore(KEY, state);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function visibleItems() {
    var s = state.settings;
    var list = ITEMS.filter(function (it) {
      if (state.hidden[it.id]) return false;
      if (it.noDay && s.stay === "day") return false;
      if (it.seasons && it.seasons.indexOf(s.season) === -1) return false;
      if (it.ages && !it.ages.some(function (a) { return s.ages.indexOf(a) !== -1; })) return false;
      if (it.gearRent && s.gear !== "rent") return false;
      return true;
    });
    state.custom.forEach(function (c) {
      list.push({ id: c.id, cat: "custom", label: c.label, isCustom: true });
    });
    return list;
  }

  function render() {
    var root = document.getElementById("clRoot");
    var items = visibleItems();
    var done = 0;
    var html = "";

    CATS.forEach(function (cat) {
      var group = items.filter(function (it) { return it.cat === cat.id; });
      if (!group.length) return;
      var groupDone = group.filter(function (it) { return state.checked[it.id]; }).length;
      done += groupDone;
      html += '<div class="cl-group"><h2 class="cl-group-title">' + cat.name +
        '<span class="cl-group-count">' + groupDone + " / " + group.length + "</span></h2>";
      group.forEach(function (it) {
        var isDone = !!state.checked[it.id];
        var rentTag = it.rent && state.settings.gear === "rent" ? '<span class="tag">レンタル</span>' : "";
        html +=
          '<label class="cl-item' + (isDone ? " is-done" : "") + '">' +
          '<input type="checkbox" data-id="' + it.id + '"' + (isDone ? " checked" : "") + " />" +
          '<span class="cl-item-text"><span class="cl-item-main">' + esc(it.label) + "</span>" + rentTag +
          (it.note ? '<span class="cl-item-note">' + esc(it.note) + "</span>" : "") + "</span>" +
          '<button type="button" class="cl-del" data-remove="' + it.id + '" aria-label="' + esc(it.label) + 'をリストから外す">' +
          (it.isCustom ? "削除" : "不要") + "</button>" +
          "</label>";
      });
      html += "</div>";
    });

    root.innerHTML = html;
    document.getElementById("clProgress").innerHTML =
      '<span class="num">' + done + "</span> / " + items.length + " 準備できた";

    var hiddenCount = Object.keys(state.hidden).filter(function (k) { return state.hidden[k]; }).length;
    var note = document.getElementById("clHiddenNote");
    note.innerHTML = hiddenCount
      ? "「不要」にした項目が " + hiddenCount + ' 個あります。<button type="button" class="cl-del" id="clRestore" style="text-decoration:underline">すべて戻す</button>'
      : "";
  }

  function renderSettings() {
    document.querySelectorAll("[data-setting]").forEach(function (row) {
      var key = row.getAttribute("data-setting");
      var multi = row.hasAttribute("data-multi");
      row.querySelectorAll(".chip").forEach(function (chip) {
        var v = chip.getAttribute("data-value");
        var on = multi ? state.settings[key].indexOf(v) !== -1 : state.settings[key] === v;
        chip.setAttribute("aria-pressed", String(on));
      });
    });
  }

  function listText() {
    var items = visibleItems().filter(function (it) { return !state.checked[it.id]; });
    if (!items.length) return "キャンプの持ち物、全部そろいました！";
    var lines = ["【キャンプの持ち物 まだの物】"];
    CATS.forEach(function (cat) {
      var g = items.filter(function (it) { return it.cat === cat.id; });
      if (!g.length) return;
      lines.push("", "■" + cat.name);
      g.forEach(function (it) { lines.push("・" + it.label); });
    });
    return lines.join("\n");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("clRoot")) return;
    renderSettings();
    render();

    document.getElementById("clSettings").addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var row = chip.closest("[data-setting]");
      var key = row.getAttribute("data-setting");
      var v = chip.getAttribute("data-value");
      if (row.hasAttribute("data-multi")) {
        var arr = state.settings[key];
        var i = arr.indexOf(v);
        if (i === -1) arr.push(v);
        else arr.splice(i, 1);
      } else {
        state.settings[key] = v;
      }
      save();
      renderSettings();
      render();
    });

    document.getElementById("clRoot").addEventListener("change", function (e) {
      var id = e.target.getAttribute("data-id");
      if (!id) return;
      state.checked[id] = e.target.checked;
      save();
      render();
    });

    document.getElementById("clRoot").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-remove]");
      if (!btn) return;
      e.preventDefault();
      var id = btn.getAttribute("data-remove");
      var custom = state.custom.filter(function (c) { return c.id === id; })[0];
      if (custom) {
        state.custom = state.custom.filter(function (c) { return c.id !== id; });
        window.cbToast("「" + custom.label + "」を削除しました");
      } else {
        state.hidden[id] = true;
        window.cbToast("リストから外しました。ページ下の「すべて戻す」で元に戻せます");
      }
      delete state.checked[id];
      save();
      render();
    });

    document.getElementById("clHiddenNote").addEventListener("click", function (e) {
      if (e.target.id !== "clRestore") return;
      state.hidden = {};
      save();
      render();
    });

    document.getElementById("clAddForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("clAddInput");
      var label = input.value.trim();
      if (!label) return;
      state.custom.push({ id: "c" + Date.now(), label: label });
      input.value = "";
      save();
      render();
      window.cbToast("「" + label + "」を追加しました");
    });

    document.getElementById("clReset").addEventListener("click", function () {
      if (!confirm("チェックを全部外して、次のキャンプ用にしますか？（追加した項目は残ります）")) return;
      state.checked = {};
      save();
      render();
    });

    document.getElementById("clLine").addEventListener("click", function () {
      window.open("https://line.me/R/share?text=" + encodeURIComponent(listText()), "_blank", "noopener");
    });

    document.getElementById("clCopy").addEventListener("click", function () {
      var text = listText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { window.cbToast("まだの物をコピーしました"); },
          function () { window.cbToast("コピーできませんでした"); }
        );
      } else {
        window.cbToast("このブラウザではコピーできません");
      }
    });

    document.getElementById("clPrint").addEventListener("click", function () {
      window.print();
    });
  });
})();
