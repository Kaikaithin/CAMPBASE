// はじめての人向けの入口。calm.js のあとに読み込む
document.addEventListener("DOMContentLoaded", () => {
  // 1回目を終えてからでよい項目は、ひとつにたたむ
  const LATER = {
    "step-3": [[2, 3], "焚き火料理と世界の料理"],
    "step-4": [[1, 2, 6], "工作・運動・チャレンジ"],
    "step-7": [[3, 5, 6], "雨の日の撤収・積み込み・手入れ"]
  };
  Object.entries(LATER).forEach(([id, [picks, name]]) => {
    const list = document.querySelector(`#${id} .topics`);
    const items = picks.map((n) => document.getElementById(`${id}-topic-${n}`));
    list.insertAdjacentHTML("beforeend", `<details class="more-fold"><summary>さらに見る：${name}</summary><div class="fold-body"></div></details>`);
    list.lastElementChild.lastElementChild.append(...items);
    list.querySelectorAll(".topic .no").forEach((no, i) => { no.textContent = i + 1; });
  });

  // 2か所に分かれていた安全の話を、ステップ5にまとめる
  const safety = document.getElementById("safety-guidelines");
  document.querySelector("#step-6 .topics").insertAdjacentHTML("afterend", `<details class="more-fold safety-fold"><summary>公的機関の資料をもとにした、場面ごとの注意</summary></details>`);
  safety.className = "fold-body";
  safety.querySelector("h2").remove();
  document.querySelector(".safety-fold").append(safety);

  // 目次
  document.querySelectorAll('[data-toc-group="safety-guidelines"]').forEach((g) => g.remove());
});
