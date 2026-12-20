const TOPIC_ICONS = {
      calendar: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      child: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.5"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>`,
      tent: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20L12 4l9 16H3z"/><path d="M12 4v16"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
      checklist: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><polyline points="8 11 10.5 13.5 16 8"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
      bed: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7v11"/><path d="M21 11v7"/><path d="M3 14h18"/><path d="M7 14v-3h4v3"/><path d="M11 11h7a3 3 0 0 1 3 3"/></svg>`,
      chair: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v10h12"/><path d="M6 14l-2 6"/><path d="M18 14l2 6"/></svg>`,
      pan: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="13" r="6"/><line x1="15.5" y1="10.5" x2="21" y2="8"/></svg>`,
      meal: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13h16a8 8 0 0 1-16 0z"/><line x1="3" y1="13" x2="21" y2="13"/><line x1="9" y1="8" x2="9" y2="10"/><line x1="15" y1="8" x2="15" y2="10"/></svg>`,
      flame: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c2.5 3 5 5.5 5 9a5 5 0 0 1-10 0c0-2 1-4 2.5-5.5C9.5 8 10.5 9 12 9c0-2.5-.5-4 0-6z"/><line x1="5" y1="20" x2="19" y2="20"/></svg>`,
      globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z"/></svg>`,
      basket: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16l-1.5 9h-13L4 10z"/><path d="M8 10l3-5"/><path d="M16 10l-3-5"/></svg>`,
      leaf: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10 11 5 19 5c0 8-5 14-14 14z"/><line x1="5" y1="19" x2="13" y2="11"/></svg>`,
      spark: `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 3 14.5 9.5 21 12 14.5 14.5 12 21 9.5 14.5 3 12 9.5 9.5 12 3"/></svg>`,
      flag: `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="4" x2="5" y2="21"/><path d="M5 5h12l-2.5 4L17 13H5"/></svg>`,
      stars: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><circle cx="18.5" cy="17.5" r="1"/><circle cx="6.5" cy="18.5" r="1"/></svg>`,
      alert: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4L3 20h18L12 4z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.8"/></svg>`,
      firstaid: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M9 6V4h6v2"/><line x1="12" y1="10" x2="12" y2="15"/><line x1="9.5" y1="12.5" x2="14.5" y2="12.5"/></svg>`,
      compass: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15 9 13 13 9 15 11 11 15 9"/></svg>`,
      thermo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 14.8V6a2 2 0 0 0-4 0v8.8a4 4 0 1 0 4 0z"/></svg>`,
      umbrella: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 0 1 18 0H3z"/><path d="M12 12v6a2 2 0 0 1-4 0"/></svg>`,
      info: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="0.8"/></svg>`,
      check: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg>`,
      car: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11l2-5h10l2 5"/><rect x="3" y="11" width="18" height="6" rx="2"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/></svg>`,
      sun: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21"/><line x1="3" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21" y2="12"/></svg>`
    };

    // --- 家族とキャンプ ①〜⑥ 完全データ（各ボックス要約小見出し＋⑥撤収7項目構成） ---
    const FAMILY_STEPS = [
      {
        id: "step-1",
        num: "①",
        shortLabel: "① 家族キャンプの準備",
        title: "① 家族キャンプの準備",
        image: "image/step1/step1-3.jpg",
        lead: "はじめてなら、近場・1泊・区画サイトで十分。予定は詰め込まないのがいちばんのコツです。",
        topics: [
          {
            icon: "calendar",
            title: "家族キャンプの計画の立て方",
            summary: "日程・目的・サイトの種類を決める",
            visualLayout: {
              intro: "まずは次の3つを決めよう！",
              cards: [
                {
                  image: "image/step1/step1-5.png",
                  title: "① 日程・エリア",
                  caption: "自宅から1〜1.5時間以内がおすすめ"
                },
                {
                  image: "image/step1/step1-2.jpg",
                  title: "② キャンプの目的",
                  caption: "川遊び・釣り・温泉など"
                },
                {
                  image: "image/step1/step1-4.png",
                  title: "③ サイトの種類",
                  caption: "オートサイト・フリーサイトなど"
                }
              ],
              tipTitle: "ポイント",
              tipBody: "サイトの種類で迷ったら、すぐ下の「キャンプ場の選び方」を見てください。"
            }
          },
          {
            icon: "child",
            title: "子供の年齢に合わせた準備",
            summary: "0歳〜小学生、年齢ごとの持ち物",
            isAgePrepWidget: true,
            detail: "大人の持ち物を小さくするだけでは不十分。年齢・発達段階・生活習慣に合わせて「衣類・寝具・食事・安全・遊び」を変えるのが成功のコツです。"
          },
          {
            icon: "tent",
            title: "キャンプ場の選び方",
            summary: "トイレ・地面・管理人で選ぶ",
            isCampsiteGuide: true,
            detail: "景色や料金だけでなく「子どもが安全に過ごせるか」「親が無理なく見守れるか」を基準に選ぶのがファミリーキャンプ成功の鍵です。"
          },
          {
            icon: "clock",
            title: "当日の段取り",
            summary: "到着から寝るまでの時間配分",
            isScheduleTipsGuide: true,
            detail: "子ども連れのキャンプは時間通りに進まないもの。単なる時刻表よりも「いつ・何を済ませておくか」の段取りを押さえることで、当日のバタバタを防げます。"
          },
          {
            icon: "checklist",
            title: "初心者向け持ち物チェックリスト",
            summary: "ページ下のリストの使い方",
            detail: "ページ一番下の「家族キャンプ 持ち物チェックリスト」で『必須』『あると便利』『オプション』ごとにチェックしながら準備を進められます。"
          }
        ]
      },
      {
        id: "step-2",
        num: "②",
        shortLabel: "② 家族向けキャンプ用品",
        title: "② 家族向けキャンプ用品",
        image: "image/step2/rentalset-4.605f8863.jpg",
        lead: "最初はレンタルで十分。買うなら、寝心地に直結する寝袋とマットからがおすすめです。",
        topics: [
          {
            icon: "tent",
            title: "ファミリー向けテントの種類",
            summary: "4つの形のちがい",
            isTentTypesGuide: true,
            detail: "ファミリーキャンプで使うテントには、いくつかの形状があります。家族の人数やキャンプの過ごし方に合わせて選びましょう。"
          },
          {
            icon: "checklist",
            title: "ファミリー向けテントの選び方",
            summary: "人数に合うサイズと、見るべき数字",
            isTentSelectionGuide: true,
            detail: "テントを選ぶときは、見た目や価格だけでなく、広さ・設営のしやすさ・雨への強さ・通気性なども確認する必要があります。"
          },
          {
            icon: "bed",
            title: "子供が快適に寝られる寝具",
            summary: "寝袋とマットの組み合わせ",
            isKidsBeddingGuide: true,
            detail: "地面の硬さや冷え、日中との気温差に備えて、寝る場所の作り方や季節に合った寝具を準備しましょう。"
          },
          {
            icon: "chair",
            title: "ファミリー向けテーブル・チェア",
            summary: "高さと幅の目安",
            isTableChairGuide: true,
            detail: "家族の人数や子どもの年齢に合わせてテーブルとチェアを選びましょう。"
          }
        ]
      },
      {
        id: "step-3",
        num: "③",
        shortLabel: "③ 家族で楽しむキャンプ飯",
        title: "③ 家族で楽しむキャンプ飯",
        image: "image/step3/キャンプ飯.jpg",
        lead: "凝った料理より、すぐ食べられて子どもが手伝えるもの。下ごしらえは家で済ませておきます。",
        topics: [
          {
            icon: "pan",
            title: "子供と一緒に作れる料理",
            summary: "はさむ・のせるだけの4品",
            isMealCardsTopic: true,
            intro: "火から離れたテーブルで「挟む・のせる・包む・混ぜる」など、子どもが楽しく参加できるメニューをまとめました。",
            sourceNote: "※参考レシピサイト：DELISH KITCHEN、クラシル、おさらいキッチン",
            cards: [
              {
                badge: "挟んで焼くだけ",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/154422613685305747",
                title: "ボリューム満点！ポークチャップホットサンド",
                image: "image/step3/1.jpg",
                desc: "ケチャップとソースで炒めた豚肉・玉ねぎ・チーズやレタスを食パンに挟んでこんがり焼くだけ。食べ応え満点で子どもも大満足です。",
                tip: "具材は事前に炒めて保存袋に入れておくと、現地では挟んで焼くだけで完成します。"
              },
              {
                badge: "のせて焼くだけ",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/216149284129604767",
                title: "簡単に作れる！ベーコンとコーンのピザトースト",
                image: "image/step3/2.jpg",
                desc: "食パンにトマトソース・コーン・ウインナー・ピザ用チーズをのせて焼くだけ。子どもがトッピングを担当すると楽しく作れます。",
                tip: "フライパンで焼く場合は弱めの中火で蓋をして、チーズがとろけたら完成です。"
              },
              {
                badge: "混ぜて焼くだけ",
                source: "おさらいキッチン参考",
                recipeLabel: "おさらいキッチンでレシピを探す",
                recipeUrl: "https://www.osarai-kitchen.com/nhk/%e3%82%b4%e3%83%bc%ef%bc%81%e3%82%b4%e3%83%bc%ef%bc%81%e3%82%ad%e3%83%83%e3%83%81%e3%83%b3%e6%88%a6%e9%9a%8a%e3%82%af%e3%83%83%e3%82%af%e3%83%ab%e3%83%b3/%e3%83%81%e3%82%ad%e3%83%b3%e3%81%a8%e3%81%98%e3%82%83%e3%81%8c%e3%81%84%e3%82%82%e3%81%ae%e3%83%8f%e3%83%bc%e3%83%96%e3%82%bd%e3%83%86%e3%83%bc/",
                title: "チキンとじゃがいものハーブソテー",
                image: "image/step3/28688850_s.jpg",
                desc: "一口大に切った鶏肉とじゃがいもに下味をつけてフライパンで香ばしく焼き上げるだけ。シンプルながらご飯にもパンにも合います。",
                tip: "じゃがいもは薄めや小さめに切ると火が通りやすく、子どもも食べやすくなります。"
              },
              {
                badge: "のせて焼くだけ",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/144707415361716493",
                title: "とろ〜りチョコ＆マシュマロのスモアトースト",
                image: "image/step3/3.jpg",
                desc: "刻んだチョコレートとマシュマロをパンにのせてこんがり焼くだけ。外は香ばしく中はとろっとしたおやつが手軽に作れます。",
                tip: "焼き立ては熱いので、少し落ち着かせてから切り分けると安全です。"
              }
            ]
          },
          {
            icon: "meal",
            title: "簡単な朝食メニュー",
            summary: "洗い物が少ない4品",
            isMealCardsTopic: true,
            intro: "撤収の朝は「短時間・洗い物少なめ・前日仕込みOK」が鉄則。人気の定番朝ごはんをキャンプ向けにアレンジしました。",
            sourceNote: "※参考レシピサイト：DELISH KITCHEN、クラシル、Cookpad",
            cards: [
              {
                badge: "牛乳パック活用",
                source: "Cookpad参考",
                recipeLabel: "Cookpadでレシピを探す",
                recipeUrl: "https://cookpad.com/jp/recipes/25041732?ref=search&search_term=%E3%82%AB%E3%83%BC%E3%83%88%E3%83%B3%E3%83%89%E3%83%83%E3%82%AF",
                title: "香ばしく仕上がる！牛乳パックのカートンドッグ",
                image: "image/step3/4.jpg",
                desc: "切れ目を入れたパンにソーセージやチーズ・野菜を挟み、アルミホイルで包んで牛乳パックに入れて焼き上げる定番朝ごはんです。",
                tip: "チーズはソーセージの下に挟むと、ホイルにくっつきにくくきれいに仕上がります。"
              },
              {
                badge: "簡単においしい",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/curations/15856",
                title: "ハムとチーズのホットサンド",
                image: "image/step3/bew443rxj9.jpg",
                desc: "ハムとチーズなど、生ものが少ない具なら朝でも安心。具を変えれば毎回ちがう味になります。",
                tip: "焦げやすいので、ときどき開けて焼き色を確認しましょう。"
              },
              {
                badge: "フライパンで簡単",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/144242880926450153",
                title: "バター香る！ふわふわフレンチトースト",
                image: "image/step3/5.jpg",
                desc: "卵・牛乳・砂糖を混ぜた液を染み込ませたパンをバターでじっくり焼くだけ。仕上げにはちみつや粉砂糖をかけると特別感が出ます。",
                tip: "前日の夜に卵液へ浸して保冷しておくと、朝はフライパンで焼くだけで時短になります。保冷バックがない場合は朝作りましょう"
              },
              {
                badge: "切って焼くだけ！朝ごはんの1品に",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/166857716650738156",
                title: "ホクホクジューシー！ジャーマンチーズポテト",
                image: "image/step3/6.jpg",
                desc: "じゃがいもとベーコンを炒めて、マスタードとマヨネーズで味つけ。前の晩の残りのじゃがいもでも作れます。",
                tip: "黒こしょうやパセリを少し添えると、残り物でもぐっと華やかな味になります。"
              }
            ]
          },
          {
            icon: "flame",
            title: "家族で楽しむ焚き火料理",
            summary: "ホイルとスキレットで作る4品",
            isMealCardsTopic: true,
            intro: "焚き火やスキレット・ホイルで作りやすい家族向けメニューにまとめました。",
            sourceNote: "※参考レシピサイト：hinata",
            cards: [
              {
                badge: "ホイルで包むだけ",
                source: "hinata参考",
                recipeLabel: "hinataでレシピを見る",
                recipeUrl: "https://hinata.me/article/796990916213086058",
                title: "トマトとチーズのホイル焼き",
                image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
                desc: "断面が見えるように切ったトマトにピザ用チーズとバジルをのせ、塩コショウ・オリーブオイルを振ってアルミホイルで包んで弱火で3〜5分焼くだけ。",
                tip: "チーズの溶け加減が見やすいようにアルミホイルを開けやすく包み、取り出すときは熱いトマトに注意しましょう。"
              },
              {
                badge: "スキレットで簡単",
                source: "hinata参考",
                recipeLabel: "hinataでレシピを見る",
                recipeUrl: "https://hinata.me/article/796990916213086058",
                title: "スキレットでマシュマロディップ",
                image: "image/step3/article_pc_image02.jpg",
                desc: "スキレットに板チョコを割り入れ、その上にマシュマロをたっぷりのせて弱火の場所で加熱。軽く焦げ目がついたらクラッカーにつけて楽しむ定番スイーツです。",
                tip: "火にかけすぎると硬くなってしまうため、熾火や遠火の弱火で溶け具合を見ながら焼きましょう。"
              },
              {
                badge: "甘いホイルスイーツ",
                source: "hinata参考",
                recipeLabel: "hinataでレシピを見る",
                recipeUrl: "https://hinata.me/article/796990916213086058",
                title: "りんごとさつまいものホイル焼き",
                image: "image/step3/article_pc_3__2_.jpg",
                desc: "5mm程度に薄切りしたりんごとさつまいもをアルミホイルに交互に並べ、バター・砂糖・レモン汁・シナモンを加えて包み、弱火で約15分焼き上げます。",
                tip: "加熱中にりんごから甘い果汁がたくさん出るため、ホイルの端をしっかり折り返して包むのがポイントです。"
              },
              {
                badge: "ダッチオーブンで豪快",
                source: "hinata参考",
                recipeLabel: "hinataでレシピを見る",
                recipeUrl: "https://hinata.me/article/796990916213086058",
                title: "まるっと豪快ローストチキン",
                image: "image/step3/article_pc_GettyImages-495962860.jpg",
                desc: "塩コショウとにんにくを擦り込んだ丸鶏のお腹に玉ねぎ・ローズマリーを詰め、じゃがいもやにんじんと一緒にダッチオーブンで約1時間じっくり焼き上げるごちそうです。",
                tip: "鶏の下ごしらえと漬け込みまで自宅で済ませてクーラーボックスで持参すると、現地では焼くだけで楽しめます。"
              }
            ]
          },
          {
            icon: "globe",
            title: "世界のアウトドア料理",
            summary: "慣れてきたら挑戦したい4品",
            isMealCardsTopic: true,
            intro: "キャンプのフライパンやテーブルで作りやすい世界料理4品をピックアップしました。",
            sourceNote: "※参考レシピサイト：DELISH KITCHEN、クラシル",
            cards: [
              {
                badge: "フライパンひとつ",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/118952980689977766",
                title: "フライパンひとつで！簡単シーフードパエリア",
                image: "image/step3/photo-1534080564583-6be75777b70a.jpg",
                desc: "お米とシーフードミックス・カラーピーマンなどを調味料と一緒に炊き上げるだけ。彩りがよく、家族で取り分けやすい一品です。",
                tip: "炊き上がり前にチーズやレモンを添えると、味の変化も楽しめます。"
              },
              {
                badge: "みんなで手巻き",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/curations/6993",
                title: "具材を包んで楽しい！お手軽タコス",
                image: "image/step3/axsishcxf9.jpg",
                desc: "タコミートやひき肉炒め・レタス・トマト・チーズをトルティーヤに巻いて食べるスタイル。自分で具材を選べるので子どもにも好評です。",
                tip: "こぼれやすいので、トルティーヤを半分に折るか小さめサイズにすると食べやすくなります。"
              },
              {
                badge: "生地から焼く体験",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/397215754832839033",
                title: "フライパンで焼く！手作りフラットブレッド",
                image: "image/step3/8.jpg",
                desc: "小麦粉・塩・オリーブオイル・水などを混ぜて伸ばした生地をフライパンで焼くだけ。カレーや炒め物と合わせて楽しめます。",
                tip: "生地を薄めに伸ばすと中まで火が通りやすく、もちっと香ばしく焼き上がります。"
              },
              {
                badge: "ビスケットで挟む",
                source: "DELISH KITCHEN参考",
                recipeLabel: "DELISH KITCHENでレシピを探す",
                recipeUrl: "https://delishkitchen.tv/recipes/529708549022942337",
                title: "手軽で可愛い！チョコ＆マシュマロスモア",
                image: "image/step3/9.jpg",
                desc: "ビスケットにマシュマロと板チョコをのせて温め、サンドする定番スイーツ。食後のデザートタイムがぐっと盛り上がります。",
                tip: "チョコレートは割りやすいサイズにしておくと、均等に溶けやすくなります。"
              }
            ]
          },
        ]
      },
      {
        id: "step-4",
        num: "④",
        shortLabel: "④ 親子で楽しむ体験・遊び",
        title: "④ 親子で楽しむ体験・遊び",
        image: "image/step4/TOP.jpg",
        lead: "特別な道具がなくても、葉っぱ探しや星空で子どもは十分楽しめます。",
        topics: [
          {
            icon: "leaf",
            title: "自然と触れ合う遊び",
            summary: "道具がほとんどいらない遊び",
            isPlayCategoryTopic: true,
            intro: "自然の中には、普段の生活ではなかなか出会えない発見がたくさんあります。周囲を散策しながら、植物や生き物を探してみましょう。",
            cards: [
              {
                badge: "道具ほぼ不要",
                prep: "準備：ほぼ不要",
                age: "目安：幼児〜小学生",
                title: "自然探索・宝探し",
                image: "image/step4/step4-1.jpg",
                desc: "葉っぱ、松ぼっくり、きれいな石などを探す遊び。「一番大きな葉っぱを見つけよう」「丸い石を探そう」などお題を決めるとゲーム感覚で楽しめます。"
              },
              {
                badge: "観察・調べる体験",
                prep: "準備：虫網・虫かご・図鑑",
                age: "目安：幼児〜小学生",
                title: "虫取り・生き物観察",
                image: "image/step4/step4-7.jpg",
                desc: "虫網や虫かごを使って昆虫を探してみましょう。捕まえるだけでなく、図鑑などで名前や特徴を調べてから元の場所へ逃がす体験もおすすめです。"
              },
              {
                badge: "夏・水辺の体験",
                prep: "準備：着替え・タオル・ライフジャケット",
                age: "目安：年齢・水辺の環境による",
                title: "川遊び・水遊び",
                image: "image/step4/step4-6.jpg",
                desc: "水辺で水をすくったり、平らな石で水切りに挑戦したり。夏場は水鉄砲や水遊びグッズを使うのも楽しめます（※必ず大人が付き添いましょう）。"
              }
            ]
          },
          {
            icon: "spark",
            title: "親子で作る・挑戦する",
            summary: "一緒に作る・手伝う遊び",
            isPlayCategoryTopic: true,
            intro: "子どもにとって、何かを自分の手で作ったり、普段は大人がやっている作業に参加したりすることも特別な体験になります。",
            cards: [
              {
                badge: "思い出を形に",
                prep: "準備：画用紙・のり・ペンなど",
                age: "目安：幼児〜小学生",
                title: "自然素材を使った工作",
                image: "image/step4/step4-5.jpg",
                desc: "拾った葉っぱや木の実、枝などを使って、絵やオブジェを作ります。自宅に持ち帰って飾れる、キャンプの思い出を形に残せる遊びです。"
              },
              {
                badge: "食事の準備に組み込む",
                prep: "準備：食材・調理道具",
                age: "目安：年齢に合わせて作業を分担",
                title: "キャンプ飯づくり",
                image: "image/step4/キャンプ飯.jpg",
                desc: "野菜を洗う、食材を並べる、ピザのトッピングをするなど、子どもができる作業を任せてみましょう。自分で作った料理は食べる楽しみも増します。"
              },
              {
                badge: "火の扱い方を学ぶ",
                prep: "準備：焚き火台・マシュマロ・焼き串",
                age: "目安：大人が常に付き添う",
                title: "焚き火・焼きマシュマロ",
                image: "image/step4/OIP.jpg",
                desc: "焚き火を囲んで火の様子や薪の燃え方を観察したり、マシュマロを焼いたり。火の暖かさと安全な距離の取り方を学ぶ機会にもなります。"
              },
              {
                badge: "準備・設営に組み込む",
                prep: "準備：ロープ・ペグなど",
                age: "目安：小学生〜",
                title: "ロープ結び・テント設営のお手伝い",
                image: "image/step4/step4-8.jpg",
                desc: "ロープの結び方を練習したり、ペグを並べたり、簡単な設営作業に参加してもらいます。「自分もキャンプの一員だ」と感じられる体験です。"
              }
            ]
          },
          {
            icon: "flag",
            title: "体を動かして遊ぶ",
            summary: "広場で体を動かす遊び",
            isPlayCategoryTopic: true,
            intro: "広いキャンプ場では、普段より思い切り体を動かして遊ぶこともできます。ただし、周囲のキャンパーや車の通行の邪魔にならない場所を選びましょう。",
            cards: [
              {
                badge: "定番の屋外スポーツ",
                prep: "準備：ラケット・シャトル・フリスビー",
                age: "目安：小学生〜",
                title: "バドミントン・フリスビー",
                image: "image/step1/step1-9.jpg",
                desc: "親子で気軽に楽しめる定番の外遊び。広いスペースがあれば、ラリー回数を数えるなど年齢に合わせてルールを変えて遊べます。"
              },
              {
                badge: "家族みんなで対戦",
                prep: "準備：モルックセット",
                age: "目安：小学生〜（ルール調整で幼児もOK）",
                title: "モルック",
                image: "image/step4/step4-9.jpg",
                desc: "木の棒を投げて数字の書かれたピンを倒すゲーム。力よりも狙い方や作戦が大切なので、大人と子どもが対等に楽しめます。"
              },
              {
                badge: "幼児からすぐ遊べる",
                prep: "準備：シャボン玉セット",
                age: "目安：幼児〜",
                title: "シャボン玉",
                image: "image/step4/step4-2.jpg",
                desc: "大きなシャボン玉を作ったり、風に乗ってどこまで飛ばせるか競争したり。設営の合間でも小さな子どもが参加しやすい遊びです。"
              },
              {
                badge: "バランス感覚に挑戦",
                prep: "準備：スラックラインセット",
                age: "目安：小学生〜",
                title: "スラックライン",
                image: "image/step4/step4-3.jpg",
                desc: "木などの間に張った専用ベルトの上を歩くバランス遊び。親が手を支えながら難易度を調整して挑戦できます（※施設の許可・保護カバー必須）。"
              }
            ]
          },
          {
            icon: "stars",
            title: "夜のキャンプを楽しむ",
            summary: "星空・ライト・カードゲーム",
            isPlayCategoryTopic: true,
            intro: "日が暮れてからも、キャンプならではの楽しみがあります。暗くなった自然の中で、昼間とは違う雰囲気を親子で味わってみましょう。",
            cards: [
              {
                badge: "自然のプラネタリウム",
                prep: "準備：レジャーシート・星座早見盤など",
                age: "目安：幼児〜",
                title: "星空観察",
                image: "image/step4/step4-4.jpg",
                desc: "夜空を見上げて星座や月を探してみましょう。星座早見盤やスマホアプリを使えば、星の名前や季節の星座を調べながら楽しめます。"
              },
              {
                badge: "夜の五感体験",
                prep: "準備：懐中電灯・ランタン",
                age: "目安：幼児〜（必ず大人と一緒に）",
                title: "ランタン探検",
                image: "image/step4/step4-10.jpg",
                desc: "ランタンや懐中電灯を持って、キャンプサイトの周辺を短く散策。虫の声や風の音など、昼間には気づかなかった音や景色を探してみましょう。"
              },
              {
                badge: "雨の日・就寝前にも",
                prep: "準備：カード・ボードゲーム",
                age: "目安：ゲームの難易度による",
                title: "カードゲーム・ボードゲーム",
                image: "image/step4/step4-11.jpg",
                desc: "雨の日や寝る前にも楽しめる遊び。トランプやUNO、コンパクトなボードゲームなど、テント内でも持ち運びやすいものがおすすめです。"
              }
            ]
          },
          {
            icon: "child",
            title: "年齢に合わせて遊びを選ぶ",
            summary: "年齢ごとの遊びの早見表",
            isPlayAgeTableTopic: true,
            intro: "同じ遊びでも、子どもの年齢によって楽しみ方は変わります。まずは興味を持って参加できるものから選びましょう。",
            rows: [
              { age: "2〜3歳", plays: "シャボン玉、葉っぱ集め、砂遊び、自然観察" },
              { age: "4〜6歳", plays: "宝探し、虫取り、自然工作、簡単な料理のお手伝い" },
              { age: "小学校低学年", plays: "モルック、バドミントン、星空観察、焚き火体験" },
              { age: "小学校高学年", plays: "ロープワーク、釣り、料理への本格的な参加、キャンプ設営" }
            ],
            note: "※年齢はあくまで目安です。子どもの興味や発達、遊び場の環境に合わせて調整してください。"
          },
          {
            icon: "alert",
            title: "遊ぶ前の準備と注意点",
            summary: "遊ぶ前に決めておく6つのこと",
            isPlaySafetyTopic: true,
            rules: [
              { title: "遊び道具を事前に確認する", desc: "虫網、ボール、工作道具など、必要なものを出発前にチェックリストで確認しておく。" },
              { title: "設営・撤収中の遊びを用意する", desc: "親が作業している間も子どもが安全に過ごせるよう、シャボン玉や簡単な遊びを考えておく。" },
              { title: "遊ぶ場所を決める", desc: "車の通行や他のキャンパーの区画（張り綱・ペグ周辺）を避け、遊んでよい場所を最初に親子で確認する。" },
              { title: "水辺では安全を最優先する", desc: "浅い場所でも流れや水深が変わるため、必ず大人が付き添い、状況に応じてライフジャケットを着用する。" },
              { title: "火を使う遊びは大人が管理する", desc: "焚き火や調理器具には子どもだけで近づかせず、風向きや火の粉にも注意する。" },
              { title: "キャンプ場のルールを確認する", desc: "ボール遊び、水鉄砲、スラックライン（木へのベルト固定）など、施設によって禁止されている場合もあるため事前に確認する。" }
            ]
          },
          {
            icon: "spark",
            title: "親子でチャレンジ",
            summary: "4つのチャレンジ",
            isChallengeTabTopic: true,
            intro: "キャンプ場で実際に挑戦して達成感を味わえる4つの体験ミッションです。"
          }
        ]
      },
      {
        id: "step-6",
        num: "⑤",
        shortLabel: "⑤ 子供の安全・トラブル対策",
        title: "⑤ 子供の安全・トラブル対策",
        image: "image/step6/6-1.jpg",
        lead: "出発前に、親子でルールを決めておくだけで防げる事故がほとんどです。",
        topics: [
          {
            icon: "flame",
            title: "焚き火と刃物",
            summary: "火と刃物のルール",
            isSafetyDetailTopic: true,
            intro: "キャンプでは焚き火や料理など、火や刃物を扱う機会があります。子どもが興味を持ちやすいものだからこそ、安全な使い方を教えておきましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "火の事故防止",
                badgeType: "is-red",
                title: "焚き火・火の取り扱い",
                items: [
                  "焚き火台やバーベキューコンロには、子どもだけで近づかせない",
                  "火を扱う作業は必ず大人が担当する",
                  "火の周りでは走ったり、ふざけたりしない",
                  "使用後の炭や鉄板も、完全に冷めるまで触らせない",
                  "テント内では炭火やガスコンロなどの燃焼器具を使用しない（一酸化炭素中毒の危険がある）"
                ]
              },
              {
                badge: "調理中の安全",
                badgeType: "is-amber",
                title: "刃物・調理器具の取り扱い",
                items: [
                  "包丁やナイフは子どもの手が届かない場所に保管する",
                  "使用するときは安定した場所で、大人が見守る",
                  "刃物を持ったまま歩いたり、人に向けたりしない",
                  "料理を手伝わせる場合は、年齢に合った安全な調理器具を使う",
                  "使い終わった刃物はすぐに片付ける"
                ]
              }
            ]
          },
          {
            icon: "firstaid",
            title: "虫刺されとケガ",
            summary: "虫刺されとケガ",
            isSafetyDetailTopic: true,
            intro: "キャンプ場では蚊やブヨ、ハチ、マダニなどに遭遇することがあります。虫刺されや転倒などのケガを防ぐため、事前に準備しておきましょう。",
            gridCols: "is-3col",
            blocks: [
              {
                badge: "防虫・服装",
                title: "虫刺され対策",
                items: [
                  "虫よけ剤は子どもの年齢に適した製品を選び、使用方法を守る",
                  "長袖・長ズボンを着用し、肌の露出を減らす",
                  "草むらや落ち葉の多い場所ではマダニに注意する",
                  "ハチを見つけても刺激せず、静かにその場から離れる",
                  "帰宅後は体や衣服にマダニなどが付着していないか確認する"
                ]
              },
              {
                badge: "足元・サイト環境",
                title: "ケガへの対策",
                items: [
                  "ペグやロープにつまずかないよう、目印を付ける",
                  "石や木の根など、足元の障害物に注意する",
                  "子どもに合ったサイズの靴を履かせる",
                  "救急セットを準備し、すぐに取り出せる場所に置く"
                ]
              },
              {
                badge: "応急処置・通報",
                badgeType: "is-red",
                isAlertBox: true,
                title: "万が一のとき",
                items: [
                  "すり傷は清潔な水で洗い、清潔なガーゼなどで保護する",
                  "やけどはすぐに流水で冷やす",
                  "強い痛みや腫れ、出血がある場合は医療機関に相談する",
                  "呼吸困難や意識障害などがある場合は119番に通報する"
                ]
              }
            ]
          },
          {
            icon: "compass",
            title: "迷子にならないために",
            summary: "はぐれないための約束",
            isSafetyDetailTopic: true,
            intro: "キャンプ場は広く、似たようなテントが並んでいることもあります。子どもが一人で移動して迷子にならないよう、事前に親子でルールを決めておきましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "事前確認・約束",
                title: "出発前・到着後に決めておくこと",
                items: [
                  "子どもだけでテントから離れない",
                  "トイレや炊事場へ行くときは、必ず大人に伝える",
                  "テントの色や目印など、自分たちのサイトの特徴を覚える",
                  "キャンプ場の管理棟やスタッフの場所を確認する",
                  "保護者の名前や連絡先を教えておく"
                ]
              },
              {
                badge: "もしはぐれたら",
                badgeType: "is-amber",
                title: "迷子になってしまったら",
                items: [
                  "走り回って探さず、できるだけその場で待つ",
                  "近くのキャンプ場スタッフや信頼できる大人に助けを求める",
                  "保護者の名前や連絡先を伝える"
                ],
                note: "小さな子どもには、保護者の連絡先を書いたカードを持たせておくと安心です。"
              }
            ]
          },
          {
            icon: "thermo",
            title: "熱中症と寒さ",
            summary: "暑さと寒さ",
            isSafetyDetailTopic: true,
            intro: "キャンプでは屋外で長時間過ごすため、暑さや寒さへの対策が必要です。子どもは遊びに夢中になると、体調の変化に気づきにくいことがあります。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "暑さ・水分補給",
                badgeType: "is-amber",
                title: "熱中症対策",
                items: [
                  "帽子を着用し、日陰で休憩する時間を作る",
                  "のどが渇く前からこまめに水分補給をする",
                  "遊びの途中でも定期的に休憩する",
                  "気温だけでなく湿度や暑さ指数も確認する",
                  "ぐったりしている、顔が赤いなどの変化に気づいたら活動を中止する"
                ]
              },
              {
                badge: "冷え込み・底冷え",
                title: "寒さ・低体温症対策",
                items: [
                  "夜間や朝方の冷え込みに備えて防寒着を用意する",
                  "汗や雨で濡れた服は早めに着替える",
                  "寝袋だけでなく、地面からの冷えを防ぐマットも用意する",
                  "子どもの体格や予想気温に合った寝具を選ぶ"
                ]
              }
            ]
          },
          {
            icon: "umbrella",
            title: "雨の日",
            summary: "雨・雷・強風のとき",
            isSafetyDetailTopic: true,
            intro: "キャンプ中に雨が降ると、外遊びができなくなったり、テント内が濡れたりすることがあります。雨が降ったときの備えと安全判断を確認しておきましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "雨天装備",
                title: "雨の日に備えて準備するもの",
                items: [
                  "レインウェア・長靴",
                  "着替え・タオル（多めに用意）",
                  "防水バッグや濡れた服を入れる厚手ゴミ袋",
                  "カードゲーム・ボードゲーム・お絵描き道具（テント内用）"
                ]
              },
              {
                badge: "増水・雷・撤退判断",
                badgeType: "is-red",
                isAlertBox: true,
                title: "雨の日の安全注意点",
                items: [
                  "テント周辺に水がたまっていないか確認する",
                  "川の近くでは増水の危険があるため、近づかない",
                  "雷が発生した場合は、建物や車など安全な場所に避難する",
                  "強風や大雨が予想される場合は、無理にキャンプを続けない"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "step-7",
        num: "⑥",
        shortLabel: "⑥ 撤収・帰宅",
        title: "⑥ 撤収・帰宅",
        image: "image/step5/5-1.jpg",
        lead: "撤収は思ったより時間がかかります。前の晩に半分片付けておくと、朝がかなり楽になります。",
        topics: [
          {
            icon: "clock",
            title: "撤収の前の晩",
            summary: "前の晩にやっておくこと",
            isSafetyDetailTopic: true,
            intro: "翌朝の撤収をスムーズにするため、前日の夜のうちにできる片付けと準備を済ませておきましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "前夜の時短仕込み",
                title: "前日の夜に済ませておく6つのこと",
                items: [
                  "翌朝使わない食器や調理器具の片付け",
                  "使用済み衣類やゴミの整理",
                  "翌朝の朝食の準備（下ごしらえや道具のまとめ）",
                  "使用しないキャンプ用品の収納",
                  "翌朝必要な収納袋や道具の準備",
                  "焚き火の完全な消火（就寝前に余裕を持って終える）"
                ],
                note: "子どもの着替えやトイレにも時間がかかるため、翌朝の動き方を家族で共有しておきましょう。"
              },
              {
                badge: "年齢別のお手伝い",
                badgeType: "is-amber",
                title: "子どもと一緒に片付けるお手伝い例",
                items: [
                  "幼児（3〜5歳）：自分の衣類をバッグにまとめる、おもちゃを集める、落ちているゴミを拾う",
                  "小学校低学年：寝袋の空気抜き手伝い、抜いたペグを数えて収納ケースに集める",
                  "小学校高学年：チェア・テーブルの拭き上げ、テント内の砂・落ち葉掃き、軽い荷物運び"
                ],
                note: "年齢に応じてできる作業を任せると、子どもも最後まで楽しく参加できます。"
              }
            ]
          },
          {
            icon: "calendar",
            title: "朝の時間割",
            summary: "11時チェックアウトの場合の時間割",
            isScheduleOverviewTopic: true,
            intro: "チェックアウト時間から逆算したモデルスケジュールです。チェックアウトの15〜30分前には基本的な片付けを終えられるよう、時間に余裕を持たせましょう。",
            scheduleTitle: "⏱ チェックアウト11:00の場合のモデルスケジュール",
            scheduleRows: [
              { time: "6:30〜7:00", action: "起床・寝具の湿気を飛ばす" },
              { time: "7:00〜8:00", action: "朝食・食器の片付け" },
              { time: "8:00〜8:30", action: "子どもの着替え・身支度" },
              { time: "8:30〜9:30", action: "小物・寝具・テーブルなどの収納" },
              { time: "9:30〜10:15", action: "テント・タープの撤収" },
              { time: "10:15〜10:45", action: "忘れ物確認・車への積み込み" },
              { time: "10:45〜11:00", action: "最終確認・チェックアウト" }
            ],
            points: [
              "※上記はあくまで一例です。テントの大きさや家族構成、天候によって時間を調整してください。",
              "チェックアウトの15〜30分前には基本的な片付けを終えられるよう、余裕を持って進めましょう。",
              "朝食はホットサンドやパンなど準備と洗い物が少ないメニューにすると時間を確保しやすくなります。"
            ]
          },
          {
            icon: "tent",
            title: "テントと道具の片付け",
            summary: "片付ける順番",
            isTeardownStepsTopic: true,
            intro: "撤収の順番と効率化のコツ、さらに作業中に子どもを危険から守る安全ルールを確認しながら進めましょう。",
            steps: [
              { num: "1", text: "寝袋・マットを広げて湿気を飛ばす" },
              { num: "2", text: "テント内の荷物を外に出す" },
              { num: "3", text: "食器・調理器具・小物類を収納する" },
              { num: "4", text: "寝袋・マットを片付ける" },
              { num: "5", text: "テーブル・チェアなどを収納する" },
              { num: "6", text: "テント・タープを乾燥できる範囲で乾かす" },
              { num: "7", text: "テント・タープを収納する" },
              { num: "8", text: "ペグ・ロープ・ポールなどの付属品を確認する" }
            ],
            tips: [
              "タープは日よけや雨よけとして最後まで残しておくと便利",
              "テント内の砂や落ち葉を取り除く",
              "ペグの泥や土を落とす",
              "収納袋や付属品をまとめる",
              "使用した道具をその都度片付ける"
            ],
            safetyRules: [
              "ペグやポールを抜くときは、子どもが近くにいないことを確認する",
              "テントやタープを倒すときは、周囲に子どもがいないか確認する",
              "車への積み込み中は、子どもが車道に出ないようにする",
              "子どもが安全に待てる場所を事前に決めておく",
              "子どもに手伝ってもらう場合は、年齢に合った安全な作業を任せる"
            ]
          },
          {
            icon: "umbrella",
            title: "雨の日の撤収",
            summary: "雨の日の撤収",
            isSafetyDetailTopic: true,
            intro: "雨の日は無理に現地ですべて乾かそうとせず、他の荷物へ水分を移さない工夫と帰宅後の乾燥を前提に手早く撤収します。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "雨天撤収の手順",
                title: "現地でやるべき雨の日の片付け",
                items: [
                  "タープの下でできるだけ荷物を片付ける",
                  "濡れたテントと乾いた寝具・衣類を分ける",
                  "防水バッグや大きな袋を用意する",
                  "濡れた道具がほかの荷物に触れないようにする"
                ]
              },
              {
                badge: "乾燥・安全判断",
                badgeType: "is-red",
                isAlertBox: true,
                title: "帰宅後の乾燥と荒天時の注意",
                items: [
                  "帰宅後はできるだけ早くテントやタープを広げて乾燥させる",
                  "強風や大雨の場合は無理に撤収せず、キャンプ場スタッフの指示に従う"
                ]
              }
            ]
          },
          {
            icon: "check",
            title: "ゴミと忘れ物の確認",
            summary: "帰る前の最終チェック",
            isSafetyDetailTopic: true,
            intro: "キャンプ場を出る前に、サイト全体と共有施設にゴミや忘れ物がないか家族全員で確認しましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "サイト・マナー確認",
                title: "キャンプ場を出る前の6つの確認",
                items: [
                  "ゴミをキャンプ場のルールに従って分別する",
                  "炭や灰を指定場所に処分する",
                  "ペグやロープを地面に残していないか確認する",
                  "テーブルの下やテント周辺に小物が落ちていないか確認する",
                  "トイレや炊事場などの共有施設に忘れ物がないか確認する",
                  "キャンプ場の設備や備品を元の状態に戻す"
                ]
              },
              {
                badge: "子連れチェック",
                badgeType: "is-amber",
                title: "子どもの忘れ物・抜き忘れ防止",
                items: [
                  "草むらやテントの隙間に子どものおもちゃ・衣類・靴下が落ちていないか確認",
                  "ペグの抜き忘れは他の利用者のケガにつながるため本数を数えて回収"
                ]
              }
            ]
          },
          {
            icon: "car",
            title: "車への積み込みと帰り道",
            summary: "車の積み方と帰り道",
            isSafetyDetailTopic: true,
            intro: "荷物の安全な積み込み方と、出発前の子どもの身支度・帰宅中の体調管理を確認しましょう。",
            gridCols: "is-2col",
            blocks: [
              {
                badge: "安全な積載",
                title: "車への積み込みルール",
                items: [
                  "重い荷物は下側に置く",
                  "荷物が走行中に動かないよう固定する",
                  "後方の視界を妨げないように積む",
                  "濡れたテントや汚れた道具は分けて積む",
                  "子どもの着替えや飲み物は取り出しやすい場所に置く"
                ]
              },
              {
                badge: "出発前・帰宅中の注意",
                badgeType: "is-amber",
                title: "子どもの身支度と安全運転",
                items: [
                  "出発前に子どものトイレと着替えを済ませておく",
                  "撤収後は疲れているため、無理せず休憩を取る",
                  "子どもが疲れている場合は無理をさせず車内環境を整える",
                  "長距離運転では定期的に休憩する",
                  "帰宅後、クーラーボックス内の食品の状態を確認する"
                ]
              }
            ]
          },
          {
            icon: "sun",
            title: "帰ってからの手入れ",
            summary: "帰ってからの手入れ",
            isMaintenanceTableTopic: true,
            intro: "帰宅後に使った道具をきれいにして保管しておくことで、カビやサビを防ぎ、次回も気持ちよくキャンプを始められます。",
            rows: [
              { item: "テント・タープ", care: "汚れを落とし、裏面や縫い目も乾燥させる" },
              { item: "寝袋", care: "洗濯表示に従って手入れし、湿気を飛ばして保管する" },
              { item: "マット", care: "表面の汚れを拭き、水分を取り除く" },
              { item: "ペグ", care: "泥を落として乾燥させ、曲がりや錆を確認する" },
              { item: "ポール", care: "汚れや水分を拭き、破損や変形を確認する" },
              { item: "バーナー", care: "メーカーの説明書に従って清掃・保管する" },
              { item: "クーラーボックス", care: "汚れや水分を取り除き、開けた状態で乾燥させる" },
              { item: "テーブル・チェア", care: "汚れを拭き、可動部やネジの緩みを確認する" },
              { item: "衣類・タオル", care: "洗濯して乾燥させる" }
            ],
            note: "※製品によって手入れ方法が異なるため、必ずメーカーの取扱説明書に従ってください。"
          }
        ]
      }
    ];


    // --- 実際に行った人の声（公開されている体験談ブログ・記事を要約。出典リンク付き） ---
    const STEP_VOICES = {
      "step-1": [
        {
          text: "はじめての子連れキャンプで、テントの設営に3時間かかった。そのあいだ子どもはずっとぐずっていた。",
          fix: "到着はチェックイン開始に合わせ、子どもの遊び道具とおやつを先に出しておく。",
          src: "soto-camp.com（150回の家族キャンプの体験記）",
          url: "https://soto-camp.com/camping/family-camping-complete-guide-2025/"
        },
        {
          text: "サイトからトイレまで歩いて5分。子どもががまんできず、大騒ぎになった。",
          fix: "予約するときに、サイトとトイレの位置を場内マップで確認する。",
          src: "キャンプを楽しもう！（はてなブログ・友人談）",
          url: "https://maributan.hatenadiary.jp/entry/2025/06/06/233842"
        }
      ],
      "step-2": [
        {
          text: "11月末に4歳の子と初キャンプ。−5℃対応の寝袋を持っていったのに、寒くてほとんど眠れなかった。",
          fix: "寝袋の表示温度だけに頼らず、マットを厚くする。湯たんぽや電気毛布も用意する。",
          src: "あんころ（note）",
          url: "https://note.com/ancoro_mochi_/n/n34720cc2e6d2"
        },
        {
          text: "ワンタッチテントを買ったら、大きなタープが車に積めなくなった。",
          fix: "買う前に、収納サイズと車の荷室の大きさを比べる。",
          src: "ママキャンパーのブログ",
          url: "https://gu-taraponnotubuyaki.com/i-do-not-need-goods/"
        },
        {
          text: "脚付きの大きなBBQグリルや重いダッチオーブンは、思ったより出番がなかった。",
          fix: "最初は家のフライパンで十分。足りない物は行ってみてから買う。",
          src: "iittko.site（買って後悔したキャンプ道具）",
          url: "https://iittko.site/camp-gear-regret-worst5/"
        }
      ],
      "step-3": [
        {
          text: "手の込んだカレーの下ごしらえに2時間。18時の予定だった夕食が20時になり、子どもは空腹でぐずり続けた。",
          fix: "下ごしらえは家で済ませる。初日はレトルトや市販品に頼ってもいい。",
          src: "soto-camp.com",
          url: "https://soto-camp.com/camping/family-camping-complete-guide-2025/"
        },
        {
          text: "夕方から料理を始めたら、ランタンだけでは手元が暗くて危なかった。",
          fix: "16時半には準備を始める。ヘッドライトがあると両手が使える。",
          src: "koeda'sファミリーキャンプ（Yahoo!ニュース エキスパート）",
          url: "https://news.yahoo.co.jp/expert/articles/5bc633836bc81ac66348929984fcd54ab90c0df9"
        },
        {
          text: "大人の好みで辛い・かたい・見た目が地味なメニューにしたら、子どもがほとんど食べなかった。",
          fix: "味はシンプルに、取り分けやすく、すぐ食べられるものを。",
          src: "キャンパパささき・4児の父（note）",
          url: "https://note.com/sasa_webwriter/n/n2e47a426cc60"
        }
      ],
      "step-4": [
        {
          text: "大人が設営に追われているあいだ、子どもは暇でぐずぐず。遊び道具が足りなかった。",
          fix: "シャボン玉やお絵かき帳を、車のいちばん取り出しやすい所に積む。",
          src: "キャンプを楽しもう！（はてなブログ・友人談）",
          url: "https://maributan.hatenadiary.jp/entry/2025/06/06/233842"
        },
        {
          text: "はじめてのキャンプの夜、聞き慣れない音が気になって家族がなかなか眠れなかった。",
          fix: "寝る前に「夜はいろんな音がするよ」と話しておく。夜のおさんぽで音の正体を探すのも楽しい。",
          src: "子育てキャンプブログ",
          url: "https://kosodatecamp.blog/%E5%88%9D%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%97%E3%81%A7%E7%9C%A0%E3%82%8C%E3%81%AA%E3%81%84%EF%BC%9F%E5%88%9D%E5%BF%83%E8%80%85%E3%83%95%E3%82%A1%E3%83%9F%E3%83%AA%E3%83%BC%E3%81%8C%E9%A9%9A%E3%81%84/"
        }
      ],
      "step-6": [
        {
          text: "夏キャンプの撤収中、まだ朝なのに息子がぐったりしてしまった。",
          fix: "撤収中も子どもは日陰で休ませ、こまめに水を飲ませる。",
          src: "いわもととしたつ（Yahoo!ニュース エキスパート）",
          url: "https://news.yahoo.co.jp/expert/articles/6420c84d73b0f388aa91dc988c5e94773ab5f14a"
        },
        {
          text: "ハイハイを始めたばかりの子が、設営中にレジャーシートの外へ出て、土を食べそうになった。",
          fix: "設営中は、子どもを見る大人を1人決めておく。",
          src: "babyco（キャンプ歴6年のママキャンパー）",
          url: "https://babyco.co.jp/akachan-camp/"
        },
        {
          text: "母子だけのキャンプで、夜の暗いトイレに子どもを連れて行くのが不安だった。テントで使える簡易トイレで解決した。",
          fix: "夜のトイレが心配なら、簡易トイレも選択肢に。",
          src: "nooooonblog",
          url: "https://nooooonblog.com/kannitore-sutu-retep-ssaizu-rebyu/"
        }
      ],
      "step-7": [
        {
          text: "最終日、お隣はもう片付いているのに自分たちは終わらない。車への積み方を忘れて手が止まった。",
          fix: "行きに荷物を積んだら、積んだ状態をスマホで撮っておく。",
          src: "ゆったりファミキャン（note）",
          url: "https://note.com/relax_famicamp/n/nd8a5373a9f37"
        },
        {
          text: "雨の後、撤収のときは晴れたので水滴をふいてしまっただけ。1か月後、インナーテントが黒カビだらけになっていた。",
          fix: "乾いて見えても、帰ったら一度広げて干す。縫い目と折り目は特に乾きにくい。",
          src: "famicam-joho.com",
          url: "https://famicam-joho.com/tent-mold-kabiwhite/"
        }
      ]
    };

    function renderVoicesHtml(stepId) {
      const voices = STEP_VOICES[stepId];
      if (!voices || !voices.length) return "";
      return `
        <div class="voice-box">
          <p class="voice-box-title">実際に行った人の声</p>
          <ul class="voice-items">
            ${voices
              .map(
                (v) => `
              <li class="voice-item">
                <p class="voice-text">${v.text}</p>
                <p class="voice-fix"><strong>対策</strong>${v.fix}</p>
                <a class="voice-src" href="${v.url}" target="_blank" rel="noopener noreferrer">${v.src} ↗</a>
              </li>
            `
              )
              .join("")}
          </ul>
          <p class="voice-note">公開されている体験談を、CAMP BASEが短くまとめて紹介しています。</p>
        </div>
      `;
    }

    // --- 家族キャンプ 持ち物チェックリスト ---
    const CHECKLIST_DATA = [
      {
        priority: "必須",
        badgeClass: "badge-must",
        items: [
          { id: "fc1", label: "テント（家族の人数＋1〜2人用）＋グランドシート" },
          { id: "fc2", label: "寝袋・厚手インフレーターマット（人数分）" },
          { id: "fc3", label: "LEDランタン（メイン用＋子供用ライト）" },
          { id: "fc4", label: "子供の着替え（1〜2セット多め）・防寒着" }
        ]
      },
      {
        priority: "あると便利",
        badgeClass: "badge-useful",
        items: [
          { id: "fc5", label: "ローテーブル＆家族分のチェア" },
          { id: "fc6", label: "クーラーボックス（飲み物用・食材用）" },
          { id: "fc7", label: "虫よけスプレー・常備薬・絆創膏セット" },
          { id: "fc8", label: "ウェットティッシュ・キッチンペーパー" }
        ]
      },
      {
        priority: "オプション",
        badgeClass: "badge-opt",
        items: [
          { id: "fc9", label: "焚き火台・耐熱グローブ・マシュマロ串" },
          { id: "fc10", label: "外遊び道具（シャボン玉・虫取り網・ボール）" },
          { id: "fc11", label: "ボードゲーム・カードゲーム（雨天・夜用）" }
        ]
      }
    ];

    // --- 子どもとキャンプするときに気を付けること（公的機関情報ベース） ---
    const SAFETY_TOP10 = [
      { rank: 1, text: "テント内で火気（炭・バーナー等）を絶対に使わない", reason: "一酸化炭素中毒・火災" },
      { rank: 2, text: "水辺では子どもから目を離さない・ライフジャケット着用", reason: "水難事故防止" },
      { rank: 3, text: "火の周りで走らない・燃えやすい服（化学繊維等）に注意", reason: "やけど・着衣着火" },
      { rank: 4, text: "生肉と食べる食材のトング・まな板・箸を分ける", reason: "食中毒防止" },
      { rank: 5, text: "熱い鍋・スキレット・焚き火台は子どもの動線から離す", reason: "接触やけど防止" },
      { rank: 6, text: "こまめな水分補給と帽子・日陰休憩の徹底", reason: "熱中症対策" },
      { rank: 7, text: "夜は早めに防寒着を着せ、地面からの冷えをマットで遮断", reason: "低体温症対策" },
      { rank: 8, text: "子どもだけで移動させない（目印・連絡先カード携帯）", reason: "迷子・転落防止" },
      { rank: 9, text: "天気急変・増水・強風時は無理せず車内や建物へ避難", reason: "自然災害リスク" },
      { rank: 10, text: "ペグや張り綱（ガイロープ）に目印をつけて転倒を防ぐ", reason: "転倒・ケガ防止" }
    ];

    const SAFETY_PHASES = [
      {
        phase: "1. 事前準備",
        title: "計画・持ち物・キャンプ場選びの安全ポイント",
        blocks: [
          {
            subTitle: "計画・場所選び",
            items: [
              "高規格キャンプ場（管理人常駐・設備充実）を優先して選ぶ",
              "川や池、崖・急斜面が近すぎない安全な区画サイトを選ぶ",
              "現地の天気予報・最低気温・避難場所（管理棟・車）を事前確認"
            ]
          },
          {
            subTitle: "持ち物・連絡準備",
            items: [
              "季節に合わせた防寒着・着替え（濡れた時用に多め）を用意",
              "虫よけ（年齢制限を確認）・救急セット・保険証コピーを持参",
              "迷子対策として保護者の連絡先を書いたカードやリストバンドを準備"
            ]
          }
        ]
      },
      {
        phase: "2. 設営",
        title: "サイト到着〜テント・タープ設営時の注意",
        blocks: [
          {
            subTitle: "ペグ・ロープ・危険箇所",
            items: [
              "ペグや張り綱（ガイロープ）に目印リボンやLEDライトを付けて転倒防止",
              "設営作業中は子どもが車道や危険エリアに行かないよう見守り役を決める",
              "強風時は無理にタープを張らず、ペグをしっかり深く打ち込む"
            ]
          },
          {
            subTitle: "火気配置のルール",
            items: [
              "焚き火台・コンロはテントから十分離し、子どもの動線から外して設置",
              "燃焼器具・燃料・ライターは子どもの手が届かない場所へ保管"
            ]
          }
        ]
      },
      {
        phase: "3. 遊び",
        title: "川遊び・虫・迷子・熱中症を防ぐルール",
        blocks: [
          {
            subTitle: "水辺・自然の危険",
            items: [
              "川・湖では必ず大人が付き添い、ライフジャケットを着用する",
              "上流の雨や増水サイン（濁り・水位上昇）が見えたら即座に水辺から離れる",
              "ハチ・マダニ・毒草に注意し、草むらでは長袖・長ズボン・帽子を着用"
            ]
          },
          {
            subTitle: "迷子・熱中症・遊具",
            items: [
              "「一人でサイトを離れない」「トイレは大人と行く」を最初に約束",
              "夢中で遊ぶ子どもに時間を決めて水分補給・日陰休憩を促す",
              "ペグやロープの近くでボール遊び・追いかけっこをしない"
            ]
          }
        ]
      },
      {
        phase: "4. 食事",
        title: "火気・刃物・食中毒・やけど防止",
        blocks: [
          {
            subTitle: "火・刃物・熱源の安全",
            items: [
              "調理・焚き火中は火の近くで走らせない（着衣着火・転倒防止）",
              "熱い鍋・スキレット・ヤカンをテーブルの端に置かない",
              "包丁・ナイフ・串・バーナーは使用後すぐに子どもの届かない場所へ収納"
            ]
          },
          {
            subTitle: "衛生・食中毒対策",
            items: [
              "生肉・魚を扱うトング・箸・まな板と、食べる用の器具を明確に分ける",
              "肉類は中心部までしっかり加熱し、食材はクーラーボックスで低温管理",
              "調理前・食事前の手洗いとアルコール消毒を徹底する"
            ]
          }
        ]
      },
      {
        phase: "5. 就寝",
        title: "夜の移動・一酸化炭素中毒・防寒対策",
        blocks: [
          {
            subTitle: "テント内の安全・換気",
            items: [
              "テント内・前室での炭火・ガスバーナー・燃焼系ランタン使用は厳禁",
              "就寝前には焚き火が完全に鎮火しているか確認する",
              "照明は安全なLEDランタンを使用し、夜間のトイレは必ず大人が同行"
            ]
          },
          {
            subTitle: "防寒・野生動物対策",
            items: [
              "地面からの冷気を遮断する厚手マット＋季節に合った寝袋で低体温症防止",
              "野生動物（クマ・イノシシ・カラス等）を寄せ付けないよう食材やゴミは車内・密閉容器へ収納"
            ]
          }
        ]
      },
      {
        phase: "6. 朝・片付け",
        title: "撤収作業・残火処理・マダニ・忘れ物確認",
        blocks: [
          {
            subTitle: "撤収中の安全・残火処理",
            items: [
              "撤収作業中は子どもがサイト外の車道へ飛び出さないよう役割分担する",
              "完全に冷めていない炭・灰・焚き火台に子どもが触れないよう注意",
              "ペグの抜き忘れは他の利用者のケガにつながるため本数を数えて回収"
            ]
          },
          {
            subTitle: "帰宅前の体調・安全チェック",
            items: [
              "帰宅前後に衣服や皮膚にマダニが付着していないか確認する",
              "ゴミの分別・サイト原状回復を行い、車に荷物を積む際は後方視界と固定を確認"
            ]
          }
        ]
      }
    ];

    const SAFETY_SOURCES = [
      {
        group: "国・省庁（事故防止・衛生・アウトドア安全）",
        items: [
          "こども家庭庁：子どもの事故防止ハンドブック",
          "消費者庁：子どもの不慮の事故防止（やけど・転落・水難等）",
          "農林水産省：バーベキューやキャンプでの食中毒予防",
          "環境省：国立公園・自然公園利用時の安全・マナー情報"
        ]
      },
      {
        group: "自治体・専門機関・野外教育団体",
        items: [
          "東京都：くらしの安全・アウトドア活動における一酸化炭素中毒・火気注意",
          "日本オートキャンプ協会（JAC）：オートキャンプ安全マニュアル",
          "消防庁・気象庁：熱中症予防情報・急な大雨や雷・増水への備え"
        ]
      }
    ];

    // --- Auto-Sliding Promo & News Banners Data ---
    const PROMO_BANNERS = [
      {
        badge: "SPECIAL FEATURE",
        badgeClass: "promo-badge-feature",
        date: "人気記事",
        title: "失敗しない！親子で作る「15分キャンプ飯」レシピ集",
        desc: "下ごしらえ済み食材で洗い物も最小限。ホットサンドや焚き火デザートなど子どもが喜ぶメニューを厳選。",
        linkText: "キャンプ飯ガイドを見る",
        href: "#step-3",
        image: "image/step3/キャンプ飯.jpg"
      },
      {
        badge: "SAFETY CAMPAIGN",
        badgeClass: "promo-badge-campaign",
        date: "安全啓発ガイド",
        title: "出発前にチェック！子どもと守るキャンプ安全10ヶ条",
        desc: "火気・水辺・迷子・食中毒対策まで、公的機関の安全基準をもとにわかりやすくまとめました。",
        linkText: "安全ガイドを確認する",
        href: "#safety-guidelines",
        image: "image/step6/6-1.jpg"
      }
    ];

    let toastTimer = null;
    function showToast(message) {
      const toastEl = document.getElementById("toastNotice");
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 2800);
    }

    function initPromoCarousel() {
      const track = document.getElementById("promoTrack");
      const dotsContainer = document.getElementById("promoDots");
      const prevBtn = document.getElementById("promoPrevBtn");
      const nextBtn = document.getElementById("promoNextBtn");
      const viewport = document.getElementById("promoViewport");
      if (!track || !dotsContainer) return;

      track.innerHTML = PROMO_BANNERS.map(
        (b) => `
        <div class="promo-slide">
          <div class="promo-banner-card">
            <img
              class="promo-banner-thumb"
              src="${b.image}"
              alt="${b.title}"
              loading="lazy"
              onerror="this.src='https://placehold.co/300x300/252523/ffffff?text=CAMP+BASE'"
            />
            <div class="promo-banner-content">
              <div>
                <div class="promo-meta-row">
                  <span class="promo-badge font-manrope ${b.badgeClass}">${b.badge}</span>
                  <span class="promo-date">${b.date}</span>
                </div>
                <h3 class="promo-banner-title" style="margin-top:4px;">${b.title}</h3>
                <p class="promo-banner-desc" style="margin-top:3px;">${b.desc}</p>
              </div>
              <a href="${b.href}" class="promo-banner-link">${b.linkText} &rarr;</a>
            </div>
          </div>
        </div>
      `
      ).join("");

      let currentIndex = 0;
      let autoTimer = null;

      function getVisibleCount() {
        return window.innerWidth >= 768 ? 2 : 1;
      }

      function getMaxIndex() {
        return Math.max(0, PROMO_BANNERS.length - getVisibleCount());
      }

      function renderDots() {
        const maxIdx = getMaxIndex();
        dotsContainer.innerHTML = "";
        for (let i = 0; i <= maxIdx; i++) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "promo-dot" + (i === currentIndex ? " is-active" : "");
          dot.setAttribute("aria-label", `バナー ${i + 1} を表示`);
          dot.addEventListener("click", () => {
            goToSlide(i);
            restartAutoSlide();
          });
          dotsContainer.appendChild(dot);
        }
      }

      function goToSlide(index) {
        const maxIdx = getMaxIndex();
        if (index > maxIdx) {
          currentIndex = 0;
        } else if (index < 0) {
          currentIndex = maxIdx;
        } else {
          currentIndex = index;
        }
        const stepPercent = 100 / getVisibleCount();
        track.style.transform = `translateX(-${currentIndex * stepPercent}%)`;
        renderDots();
      }

      function startAutoSlide() {
        stopAutoSlide();
        autoTimer = setInterval(() => {
          goToSlide(currentIndex + 1);
        }, 4200);
      }

      function stopAutoSlide() {
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      function restartAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          goToSlide(currentIndex - 1);
          restartAutoSlide();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          goToSlide(currentIndex + 1);
          restartAutoSlide();
        });
      }

      if (viewport) {
        viewport.addEventListener("mouseenter", stopAutoSlide);
        viewport.addEventListener("mouseleave", startAutoSlide);
      }

      window.addEventListener("resize", () => {
        goToSlide(currentIndex);
      });

      goToSlide(0);
      startAutoSlide();
    }

    function renderSidebarToc() {
      const tocList = document.getElementById("sideTocList");
      if (!tocList) return;

      const stepLinks = FAMILY_STEPS.map(
        (step) => `
        <a href="#${step.id}" class="toc-link" data-toc-target="${step.id}">
          <span>${step.shortLabel}</span>
        </a>
      `
      ).join("");

      tocList.innerHTML = `
        ${stepLinks}
        <div class="toc-divider"></div>
        <a href="#checklist" class="toc-link" data-toc-target="checklist">
          <span>持ち物チェックリスト</span>
        </a>
        <a href="#safety-guidelines" class="toc-link" data-toc-target="safety-guidelines">
          <span>子どもの安全</span>
        </a>
      `;

      const observedIds = [...FAMILY_STEPS.map((s) => s.id), "checklist", "safety-guidelines"];
      const links = Array.from(tocList.querySelectorAll(".toc-link"));

      function setActiveLink(id) {
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("data-toc-target") === id);
        });
      }

      function updateSideTocOnScroll() {
        const triggerLine = window.innerHeight * 0.35;
        let currentId = observedIds[0];

        observedIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerLine) {
              currentId = id;
            }
          }
        });

        setActiveLink(currentId);
      }

      window.addEventListener("scroll", updateSideTocOnScroll, { passive: true });
      window.addEventListener("resize", updateSideTocOnScroll, { passive: true });
      updateSideTocOnScroll();
    }

    const AGE_PREP_DATA = [
      {
        id: "infant",
        label: "乳幼児（0〜2歳）",
        focus: "体温・睡眠・衛生・転落対策",
        summary: [
          "夜の冷え込み対策にスリーパー・厚手マット・おくるみを用意",
          "普段食べ慣れているレトルト離乳食や使い捨てスプーンを持参",
          "おむつ替えシート・多めの着替え・おしりふきをすぐ出せる場所に収納"
        ],
        checklist: [
          "おむつ（1日6〜8枚目安）・おしりふき・防臭袋",
          "ベビーフード（食べ慣れたもの）・使い捨てエプロン",
          "スリーパー・厚手靴下・体温調節しやすい重ね着",
          "抱っこひも・ベビーカー（地面が整ったサイト向け）",
          "お気に入りのおもちゃ・絵本（寝かしつけ用）",
          "母子手帳・健康保険証・かかりつけ医の連絡先メモ"
        ]
      },
      {
        id: "preschool",
        label: "幼児（3〜5歳）",
        focus: "迷子・火や水辺の安全・退屈対策",
        summary: [
          "サイトの目印を一緒に覚え、保護者の連絡先カードをポケットに携帯",
          "虫取り網・シャボン玉など、設営中も安全に遊べる道具を用意",
          "足が地面につくローチェア・キッズチェアで食事中の転倒を防止"
        ],
        checklist: [
          "着替え（上下3〜4セット）・汚れた服を入れる防水袋",
          "保護者連絡先カード・目立つ色の帽子",
          "子ども用ローチェア（転倒しにくい安定設計）",
          "虫よけスプレー（幼児対応）・虫刺され薬・絆創膏",
          "シャボン玉・お絵描き帳・シールブック（設営中の待機用）",
          "子ども用マイ食器・蓋付きストローマグ"
        ]
      },
      {
        id: "elem-low",
        label: "小学校低学年（1〜3年生）",
        focus: "お手伝い参加・自然体験・夜間の安全",
        summary: [
          "ペグ並べや野菜洗いなど、簡単な設営・調理のお手伝いを任せる",
          "自分専用のヘッドライトや小型LEDランタンを持たせると安心感アップ",
          "川遊びや虫探しではライフジャケットと長袖・長ズボンで安全確保"
        ],
        checklist: [
          "自分専用の小型LEDライト・ヘッドライト",
          "長袖・長ズボン・履き慣れたスニーカー・レインウェア",
          "虫取り網・観察ケース・自然図鑑",
          "軍手（子ども用サイズ・薪運びや設営お手伝い用）",
          "水遊び用ライフジャケット・マリンシューズ・バスタオル",
          "トランプ・UNOなど家族で遊べるカードゲーム"
        ]
      },
      {
        id: "elem-high",
        label: "小学校高学年（4〜6年生）",
        focus: "自立した準備・火おこし・ロープ体験",
        summary: [
          "自分の着替えや寝袋の収納を「自分の役割」として一緒に準備",
          "大人の見守りのもと、火おこしやスキレット調理など本格体験に挑戦",
          "スマホやカメラで家族の記録係をお願いすると主体的に楽しめる"
        ],
        checklist: [
          "自分専用の寝袋・マット（自分で空気入れ・収納を担当）",
          "子ども用耐熱グローブ・火ばさみ（焚き火体験用）",
          "防寒ジャケット・予備の靴下・夜用パーカー",
          "双眼鏡・星座早見盤（夜の天体観察用）",
          "自分用のリュックサック（貴重品・飲み物管理用）",
          "モバイルバッテリー・カメラ（思い出記録係）"
        ]
      }
    ];

    const AGE_PREP_STORAGE_KEY = "camp_base_age_prep_v1";
    let agePrepState = { activeAgeId: "preschool", checked: {} };
    try {
      const savedAge = JSON.parse(localStorage.getItem(AGE_PREP_STORAGE_KEY) || "null");
      if (savedAge && savedAge.activeAgeId) {
        agePrepState = savedAge;
      }
    } catch (e) {}

    function saveAgePrepState() {
      try {
        localStorage.setItem(AGE_PREP_STORAGE_KEY, JSON.stringify(agePrepState));
      } catch (e) {}
    }

    function renderAgePrepWidgetHtml() {
      const summaryCards = AGE_PREP_DATA.map(
        (age) => `
        <div class="age-summary-card">
          <div class="age-badge-row">
            <span class="age-pill">${age.label}</span>
            <span class="age-focus-tag">${age.focus}</span>
          </div>
          <ul class="age-summary-list">
            ${age.summary.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </div>
      `
      ).join("");

      return `
        <div class="topic-detail">
          <p class="visual-intro">年齢によって「必要な安全対策」と「楽しめる体験」が変わります。まずは年齢別の重要ポイントを確認しましょう。</p>
          <div class="age-summary-grid">${summaryCards}</div>

          <div class="age-planner-box" id="agePlannerWidget">
            <p class="age-planner-title">🎒 年齢別・持ち物準備インタラクティブリスト</p>
            <p class="age-planner-sub">お子さまの年齢を選ぶと、優先して準備すべき専用アイテムに切り替わります（チェックは自動保存）。</p>
            <div>
              <span class="age-control-label">お子さまの年齢を選択：</span>
              <div class="age-btn-row" id="ageFilterBtns">
                ${AGE_PREP_DATA.map(
                  (a) => `
                  <button type="button" class="age-filter-btn ${agePrepState.activeAgeId === a.id ? "is-active" : ""}" data-age-id="${a.id}">
                    ${a.label}
                  </button>
                `
                ).join("")}
              </div>
            </div>
            <div class="age-checklist-grid" id="ageChecklistItems"></div>
            <div class="age-planner-footer">
              <span id="ageCheckProgress">0 / 6 完了</span>
              <button type="button" class="age-reset-btn" id="ageResetBtn">この年齢のチェックをリセット</button>
            </div>
          </div>

        </div>
      `;
    }

    function initAgePrepWidget() {
      const btnContainer = document.getElementById("ageFilterBtns");
      const itemsContainer = document.getElementById("ageChecklistItems");
      const progressEl = document.getElementById("ageCheckProgress");
      const resetBtn = document.getElementById("ageResetBtn");
      if (!btnContainer || !itemsContainer) return;

      function renderActiveAgeItems() {
        const currentAge = AGE_PREP_DATA.find((a) => a.id === agePrepState.activeAgeId) || AGE_PREP_DATA[1];
        btnContainer.querySelectorAll(".age-filter-btn").forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute("data-age-id") === currentAge.id);
        });

        let doneCount = 0;
        itemsContainer.innerHTML = currentAge.checklist
          .map((label, idx) => {
            const itemKey = `${currentAge.id}_${idx}`;
            const isDone = !!agePrepState.checked[itemKey];
            if (isDone) doneCount++;
            return `
              <label class="age-check-item ${isDone ? "is-checked" : ""}">
                <input type="checkbox" data-age-item-key="${itemKey}" ${isDone ? "checked" : ""} />
                <span>${label}</span>
              </label>
            `;
          })
          .join("");

        if (progressEl) {
          progressEl.textContent = `${doneCount} / ${currentAge.checklist.length} 完了`;
        }

        itemsContainer.querySelectorAll("input[type='checkbox']").forEach((cb) => {
          cb.addEventListener("change", () => {
            const key = cb.getAttribute("data-age-item-key");
            agePrepState.checked[key] = cb.checked;
            saveAgePrepState();
            renderActiveAgeItems();
          });
        });
      }

      btnContainer.querySelectorAll(".age-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          agePrepState.activeAgeId = btn.getAttribute("data-age-id");
          saveAgePrepState();
          renderActiveAgeItems();
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const currentAge = AGE_PREP_DATA.find((a) => a.id === agePrepState.activeAgeId) || AGE_PREP_DATA[1];
          currentAge.checklist.forEach((_, idx) => {
            delete agePrepState.checked[`${currentAge.id}_${idx}`];
          });
          saveAgePrepState();
          renderActiveAgeItems();
          showToast(`「${currentAge.label}」のチェックをリセットしました`);
        });
      }

      renderActiveAgeItems();
    }

    function renderCampsiteGuideHtml() {
      return `
        <div class="topic-detail">
          <p class="visual-intro">
            子連れで大事なのは、景色より<strong>「トイレ」と「車からの近さ」</strong>です。
          </p>


          <div class="site-step-block" id="site-guide-step1">
            <div class="site-step-header">
              <span class="site-step-pill font-manrope">STEP 1</span>
              <h4 class="site-step-title">まずは「サイトの種類」を決める</h4>
            </div>
            <p class="site-step-role">
              小さな子ども連れなら、車を横付けできて境界がはっきりしている<strong>区画オートサイト</strong>がいちばん安心です。
            </p>
            <div class="site-type-grid">
              <div class="site-type-card is-recommended">
                <div class="site-type-head">
                  <h5 class="site-type-title">区画サイト（オートサイト）</h5>
                  <span class="site-type-badge">初心者・子連れイチオシ</span>
                </div>
                <p class="site-type-desc">
                  ロープや植木で1家族ごとのスペースが区切られ、車をすぐ横に停められるタイプ。場所取りの心配がなく、荷物運びや急な雨での車内避難もスムーズです。
                </p>
              </div>
              <div class="site-type-card">
                <div class="site-type-head">
                  <h5 class="site-type-title">フリーサイト</h5>
                  <span class="site-type-badge is-sub">広々・経験者向け</span>
                </div>
                <p class="site-type-desc">
                  広い芝生などの好きな場所に自由に設営できるタイプ。開放感は抜群ですが、車から荷物を運ぶ手間や、他キャンパーとの距離・場所取りに少し慣れが必要です。
                </p>
              </div>
              <div class="site-type-card is-recommended">
                <div class="site-type-head">
                  <h5 class="site-type-title">電源付きサイト</h5>
                  <span class="site-type-badge">乳幼児・春秋の寒さ対策に◎</span>
                </div>
                <p class="site-type-desc">
                  AC電源コンセントが使えるサイト。電気毛布や扇風機、スマホ充電、調乳ポットなどが使えるため、乳幼児連れや朝晩が冷え込む季節に心強い味方になります。
                </p>
              </div>
              <div class="site-type-card">
                <div class="site-type-head">
                  <h5 class="site-type-title">コテージ・バンガロー・グランピング</h5>
                  <span class="site-type-badge is-sub">テント設営なし・デビュー向け</span>
                </div>
                <p class="site-type-desc">
                  建物や常設テントに泊まれるタイプ。テント設営・撤収がない分、BBQや自然遊びに時間を使えるため、0〜2歳児連れや雨天が心配な初キャンプに最適です。
                </p>
              </div>
            </div>
          </div>

          <div class="site-step-block" id="site-guide-step2">
            <div class="site-step-header">
              <span class="site-step-pill font-manrope">STEP 2</span>
              <h4 class="site-step-title">子連れキャンプで「絶対に外せない」3大チェックポイント</h4>
            </div>

            <div class="site-hero3-grid">
              <div class="site-hero3-card">
                <span class="site-hero3-num font-manrope">CHECK 01｜最重要</span>
                <h5 class="site-hero3-title">トイレ・水回りの清潔さ</h5>
                <p class="site-hero3-why">
                  理由：トイレが遠い・暗いと子どもが我慢してしまい、夜の移動も危険になるため。
                </p>
                <ul class="site-hero3-list">
                  <li>洋式・水洗トイレで清掃が行き届いているか</li>
                  <li>サイトから徒歩1〜2分圏内で夜間照明があるか</li>
                  <li>おむつ交換台・お湯が出る炊事場があるか</li>
                </ul>
              </div>

              <div class="site-hero3-card">
                <span class="site-hero3-num font-manrope">CHECK 02｜安全最優先</span>
                <h5 class="site-hero3-title">危険箇所の有無と管理体制</h5>
                <p class="site-hero3-why">
                  理由：設営や調理中に少し目を離した隙の転落・水難・飛び出し事故を防ぐため。
                </p>
                <ul class="site-hero3-list">
                  <li>深くて流れの速い川・崖・柵のない池が近くにないか</li>
                  <li>サイト内を一般車両がスピードを出して通らないか</li>
                  <li>管理人常駐（24時間緊急連絡可）か</li>
                </ul>
              </div>

              <div class="site-hero3-card">
                <span class="site-hero3-num font-manrope">CHECK 03｜快適さ直結</span>
                <h5 class="site-hero3-title">地面の状態（芝生・砂利・土）</h5>
                <p class="site-hero3-why">
                  理由：転んだ時のケガ防止・夜の底冷え・雨天時の泥汚れに直結するため。
                </p>
                <ul class="site-hero3-list">
                  <li>小石が少なく平坦で、寝心地が良いか</li>
                  <li>水はけが良く、雨が降っても水たまりになりにくいか</li>
                  <li>ペグがしっかり刺さる硬さか</li>
                </ul>
              </div>
            </div>

            <div class="ground-compare-box">
              <p class="ground-compare-heading">📷 写真で比べる！地面タイプ別の特徴（芝生 vs 砂利 vs 土）</p>
              <div class="ground-compare-grid">
                <div class="ground-card">
                  <img class="ground-card-img" src="image/step1/step1-6.jpg" alt="芝生サイト" loading="lazy" />
                  <div class="ground-card-body">
                    <div class="ground-card-head">
                      <h6 class="ground-card-title">① 芝生サイト</h6>
                      <span class="ground-tag-best">子連れ最適</span>
                    </div>
                    <p class="ground-card-text">クッション性が高く、子どもが転んでもケガをしにくい一番人気。テントの底面も傷みにくく快適です。</p>
                  </div>
                </div>
                <div class="ground-card">
                  <img class="ground-card-img" src="image/step1/step1-7.jpg" alt="砂利サイト" loading="lazy" />
                  <div class="ground-card-body">
                    <div class="ground-card-head">
                      <h6 class="ground-card-title">② 砂利サイト</h6>
                      <span class="ground-tag-best">雨天に強い</span>
                    </div>
                    <p class="ground-card-text">水はけが良く雨が降っても泥跳ねしにくいのが利点。厚手マットと頑丈な鍛造ペグを用意すると安心です。</p>
                  </div>
                </div>
                <div class="ground-card">
                  <img class="ground-card-img" src="image/step1/step1-8.jpg" alt="土サイト" loading="lazy" />
                  <div class="ground-card-body">
                    <div class="ground-card-head">
                      <h6 class="ground-card-title">③ 土（林間）サイト</h6>
                      <span class="ground-tag-warn">汚れ注意</span>
                    </div>
                    <p class="ground-card-text">木陰が多く夏は涼しい反面、雨上がりはぬかるみやすく靴やテントが泥汚れしやすいのでグランドシート必須。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <details class="more-fold">
            <summary>もっと詳しく：お風呂・遊び場・予約条件／キャンプ場のタイプ比較</summary>
          <div class="site-step-block" id="site-guide-step3">
            <div class="site-step-header">
              <span class="site-step-pill font-manrope">STEP 3</span>
              <h4 class="site-step-title">余裕があればあわせて確認したい4項目</h4>
            </div>
            <div class="site-sub-list">
              <div class="site-sub-row">
                <h5 class="site-sub-title">・入浴・シャワー設備（場内シャワー／近隣温泉）</h5>
                <p class="site-sub-desc">汗や泥で汚れたあとすぐに入れる場内シャワーや家族風呂、または車で10分圏内に日帰り温泉があるか確認しておきましょう。</p>
              </div>
              <div class="site-sub-row">
                <h5 class="site-sub-title">・子どもが楽しめる遊び場・自然環境</h5>
                <p class="site-sub-desc">浅瀬の小川、広い芝生広場、アスレチック遊具、昆虫採集ができる雑木林など、子どもが飽きずに過ごせる環境があると親もゆっくりできます。</p>
              </div>
              <div class="site-sub-row">
                <h5 class="site-sub-title">・自宅からのアクセス・周辺施設（スーパー・病院）</h5>
                <p class="site-sub-desc">移動時間は片道1〜1.5時間以内が目安。車で15分以内にスーパー・ホームセンター・救急対応病院があると忘れ物や急な発熱時も安心です。</p>
              </div>
              <div class="site-sub-row">
                <h5 class="site-sub-title">・予約条件・キャンセル規定・レンタル充実度</h5>
                <p class="site-sub-desc">子どもの急な体調不良や悪天候に備え、キャンセル料の発生タイミングやレンタル品（テント・寝袋・焚き火台）の有無を事前にチェックしましょう。</p>
              </div>
            </div>
          </div>

          <div class="site-step-block" id="site-guide-step4" style="margin-bottom: 14px;">
            <div class="site-step-header">
              <span class="site-step-pill font-manrope">STEP 4</span>
              <h4 class="site-step-title">キャンプ場のタイプ別比較（どこを予約する？）</h4>
            </div>
            <div class="site-compare-wrap">
              <table class="site-compare-table">
                <thead>
                  <tr>
                    <th>キャンプ場タイプ</th>
                    <th>設備・管理体制</th>
                    <th>向いているご家庭</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>高規格ファミリーキャンプ場</strong></td>
                    <td>水洗洋式トイレ・温水炊事場・風呂・売店・管理人常駐など充実</td>
                    <td>初めての家族キャンプ・乳幼児〜小学生連れ</td>
                  </tr>
                  <tr>
                    <td><strong>公園併設・公営キャンプ場</strong></td>
                    <td>大型遊具や広場が隣接し、利用料がリーズナブル</td>
                    <td>遊び重視のファミリー・まずはデイキャンプから試したい方</td>
                  </tr>
                  <tr>
                    <td><strong>自然豊かな林間・川沿いサイト</strong></td>
                    <td>木陰が多く夏も涼しい。設備は最小限の施設も多い</td>
                    <td>キャンプに慣れてきた家族・虫取りや川遊びを満喫したい方</td>
                  </tr>
                  <tr>
                    <td><strong>グランピング・コテージ施設</strong></td>
                    <td>冷暖房・ベッド・食事付きプランなどホテルに近い快適さ</td>
                    <td>0〜2歳児連れ・道具を揃える前に雰囲気を体験したい方</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          </details>

          <div class="visual-tip-callout">
            <p class="visual-tip-label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="0.8"/></svg>
              <span>迷ったら</span>
            </p>
            <p class="visual-tip-text">
              初めてのファミリーキャンプなら<strong>「自宅から1.5時間以内」×「区画オートサイト」×「水洗トイレ＆お湯が出る高規格キャンプ場」</strong>がそろっていれば、大きな失敗はしにくいです。
            </p>
          </div>
        </div>
      `;
    }

    function renderScheduleTipsGuideHtml() {
      return `
        <div class="topic-detail">
          <p class="visual-intro">
            子ども連れだと、時間どおりには進みません。<strong>「暗くなる前に何を終わらせるか」</strong>だけ決めておけば大丈夫です。
          </p>

          <div class="timing-table-box">
            <p class="timing-table-title">段取りの目安</p>
            <table class="timing-quick-table">
              <thead>
                <tr>
                  <th style="width: 34%;">場面・やること</th>
                  <th>おすすめのタイミング</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>キャンプ場への到着</strong></td>
                  <td><span class="timing-badge">チェックイン開始直後〜14時頃</span> 明るいうちに余裕を持って到着</td>
                </tr>
                <tr>
                  <td><strong>テント・寝床の設営</strong></td>
                  <td><span class="timing-badge">到着後すぐ（最優先）</span> 子どもが元気なうちに完了</td>
                </tr>
                <tr>
                  <td><strong>子どもの防寒・着替え</strong></td>
                  <td><span class="timing-badge">16:00頃（日が傾く前）</span> 寒くなる前に1枚羽織らせる</td>
                </tr>
                <tr>
                  <td><strong>ランタン点灯・夕食準備</strong></td>
                  <td><span class="timing-badge">16:30〜17:00（暗くなる前）</span> 明るいうちに下準備と点灯確認</td>
                </tr>
                <tr>
                  <td><strong>翌日の撤収準備</strong></td>
                  <td><span class="timing-badge">前日の夜（就寝前）</span> 使わない道具・食器を先に片付け</td>
                </tr>
                <tr>
                  <td><strong>朝の乾燥＆片付け開始</strong></td>
                  <td><span class="timing-badge">チェックアウト2時間前</span> 朝食後すぐに小さい道具から収納</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="smooth7-grid">
            <div class="smooth7-card">
              <img class="smooth7-img" src="image/step1/step1-11.jpg" alt="早めの到着" loading="lazy" />
              <div class="smooth7-body">
                <div>
                  <div class="smooth7-head">
                    <span class="smooth7-num font-manrope">1</span>
                    <h4 class="smooth7-title">到着は早めに、設営は明るいうちに終わらせる</h4>
                  </div>
                  <ul class="smooth7-list">
                    <li>チェックイン開始時間に合わせて到着し、まずはテントと寝床の準備を最優先で済ませるのが安心です。</li>
                  </ul>
                </div>
                <div class="smooth7-point"><strong>ポイント：</strong> 設営が終わってから遊びや散策の時間を取ると、親子ともに気持ちに余裕が生まれます。</div>
              </div>
            </div>

            <div class="smooth7-card">
              <img class="smooth7-img" src="image/step1/step1-9.jpg" alt="設営中の過ごし方" loading="lazy" />
              <div class="smooth7-body">
                <div>
                  <div class="smooth7-head">
                    <span class="smooth7-num font-manrope">2</span>
                    <h4 class="smooth7-title">設営中の子どもの過ごし方を決めておく</h4>
                  </div>
                  <ul class="smooth7-list">
                    <li>すぐに出せるレジャーシートやおやつ、シャボン玉を用意しておくとスムーズです。</li>
                  </ul>
                </div>
                <div class="smooth7-point"><strong>ポイント：</strong> 最初に「待機スペース」を作っておくと、安全面でも安心です。</div>
              </div>
            </div>

            <div class="smooth7-card">
              <img class="smooth7-img" src="image/step1/step1-1.jpg" alt="夕食・照明準備" loading="lazy" />
              <div class="smooth7-body">
                <div>
                  <div class="smooth7-head">
                    <span class="smooth7-num font-manrope">3</span>
                    <h4 class="smooth7-title">夕食と照明の準備は暗くなる前に始める</h4>
                  </div>
                  <ul class="smooth7-list">
                    <li>夕方前に、ランタンの配置、食材の下準備、防寒着の用意を済ませておくと安心です。</li>
                  </ul>
                </div>
                <div class="smooth7-point"><strong>ポイント：</strong> 食材は自宅でカットして持参すると時短になります。</div>
              </div>
            </div>

            <div class="smooth7-card">
              <img class="smooth7-img" src="image/step1/step1-12.webp" alt="早めの防寒" loading="lazy" />
              <div class="smooth7-body">
                <div>
                  <div class="smooth7-head">
                    <span class="smooth7-num font-manrope">4</span>
                    <h4 class="smooth7-title">防寒とトイレ確認は早めに行う</h4>
                  </div>
                  <ul class="smooth7-list">
                    <li>夕方から急に冷え込むため早めに上着を着せ、暗くなる前にトイレの場所を一緒に確認します。</li>
                  </ul>
                </div>
                <div class="smooth7-point"><strong>ポイント：</strong> 寝る直前にトイレへ行く習慣をつけると、夜中の移動を減らせます。</div>
              </div>
            </div>
          </div>

          <details class="more-fold">
            <summary>もっと詳しく：さらに楽になる4つの工夫</summary>
          <div class="extra4-box">
            <p class="extra4-heading">さらに楽になる4つの工夫</p>
            <div class="extra4-grid">
              <div class="extra4-item">
                <p class="extra4-title">① 予定を詰め込みすぎない</p>
                <p class="extra4-desc">観光・川遊び・凝った料理を全部入れると親が疲れてしまいます。「やりたいことは1〜2個」に絞るのがおすすめ。</p>
              </div>
              <div class="extra4-item">
                <p class="extra4-title">② 自宅での事前準備が8割</p>
                <p class="extra4-desc">食材カット、調味料の小分け、道具のグループ分けを自宅で済ませると現地での余裕が大きく変わります。</p>
              </div>
              <div class="extra4-item">
                <p class="extra4-title">③ 車への積み込み順を決めておく</p>
                <p class="extra4-desc">「最初に使うテント・シートを手前（上）に積む」だけで、到着後の設営スタートが一気に速くなります。</p>
              </div>
              <div class="extra4-item">
                <p class="extra4-title">④ 子どもに小さな役割を作る</p>
                <p class="extra4-desc">ランタン係・ペグ数え係・乾杯係など年齢に合う役割を渡すと、子どもも楽しく主体的に動けます。</p>
              </div>
            </div>
          </div>
          </details>
        </div>
      `;
    }

    function renderTentTypesGuideHtml() {
      const tentTypes = [
        {
          num: "1",
          title: "ドーム型テント",
          image: "image/step2/step2-1.jpg",
          summary: "複数のポールを交差させて立ち上げる、最もオーソドックスなテントです。構造がシンプルで設営しやすく、初心者にも扱いやすいのが特徴です。",
          merits: ["設営が比較的簡単", "風に対して安定しやすい", "種類が豊富で価格帯も選びやすい"],
          demerits: ["寝室中心の構造のため、リビングスペースは別にタープが必要になることが多い"],
          recommend: "初めてのファミリーキャンプで、設営のしやすさを重視したい家庭"
        },
        {
          num: "2",
          title: "2ルームテント",
          image: "image/step2/step2-2.jpg",
          summary: "寝室とリビングスペースが一体になった大型テントです。タープを別に張らなくても、テント内で食事やくつろぎの時間を過ごせます。",
          merits: ["リビングと寝室を1つのテントで確保できる", "雨や風、虫を防ぎながら過ごしやすい", "荷物を置くスペースを取りやすい"],
          demerits: ["サイズが大きく、収納時や持ち運び時にかさばりやすい", "慣れるまでは設営・撤収に時間がかかることがある"],
          recommend: "小さな子どもがいて、天候に左右されにくい快適な空間を作りたい家庭"
        },
        {
          num: "3",
          title: "トンネル型テント",
          image: "image/step2/step2-3.jpg",
          summary: "アーチ状のポールを並べてトンネルのように立ち上げるテントです。天井が高く、室内空間を広く使いやすい構造です。",
          merits: ["室内が広く、圧迫感が少ない", "家族全員で動きやすい", "レイアウトの自由度が高い"],
          demerits: ["横風の影響を受けやすいため、ペグやロープでしっかり固定する必要がある", "設営スペースを広めに確保する必要がある"],
          recommend: "広々とした居住空間を重視したいファミリー"
        },
        {
          num: "4",
          title: "ワンポールテント（ティピー型）",
          image: "image/step2/step2-4.jpg",
          summary: "中央に1本のポールを立てて設営する円すい形のテントです。見た目がおしゃれで、設営手順がわかりやすいのが特徴です。",
          merits: ["ポールの本数が少なく、設営がシンプル", "天井が高く開放感がある", "デザイン性が高い"],
          demerits: ["端の部分は天井が低くなり、デッドスペースができやすい", "中央にポールがあるため、レイアウトに工夫が必要"],
          recommend: "設営の手軽さとデザイン性の両方を重視したい家庭"
        }
      ];

      return `
        <div class="topic-detail">
          <p class="visual-intro">
            ファミリーキャンプで使うテントには、いくつかの形状があります。家族の人数やキャンプの過ごし方に合わせて選びましょう。
          </p>
          <div class="tent-types-grid">
            ${tentTypes
              .map(
                (t) => `
              <div class="sleep-compact-card">
                <img class="sleep-compact-img" src="${t.image}" alt="${t.title}" loading="lazy" />
                <div class="sleep-compact-body">
                  <div class="tent-type-head">
                    <span class="tent-type-num font-manrope">${t.num}</span>
                    <h4 class="tent-type-title">${t.title}</h4>
                  </div>
                  <p class="sleep-compact-summary">${t.summary}</p>
                  <button type="button" class="sleep-expand-btn" data-sleep-toggle aria-expanded="false">
                    <span>詳しく見る</span>
                    <span class="font-manrope">&#9660;</span>
                  </button>
                  <div class="sleep-detail-panel">
                    <div class="tent-pros-cons">
                      <div class="tent-box-merit">
                        <span class="tent-box-label">メリット</span>
                        <ul class="tent-box-list">${t.merits.map((m) => `<li>${m}</li>`).join("")}</ul>
                      </div>
                      <div class="tent-box-demerit">
                        <span class="tent-box-label">デメリット</span>
                        <ul class="tent-box-list">${t.demerits.map((d) => `<li>${d}</li>`).join("")}</ul>
                      </div>
                    </div>
                    <div class="tent-recommend-bar"><strong>こんな家族におすすめ：</strong>${t.recommend}</div>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="tent-compare-section">
            <h4 class="tent-sub-heading">📊 ファミリー向けテントの種類比較</h4>
            <div class="site-compare-wrap">
              <table class="site-compare-table">
                <thead>
                  <tr>
                    <th>種類</th>
                    <th>設営のしやすさ</th>
                    <th>広さ・居住性</th>
                    <th>雨の日の快適さ</th>
                    <th>特徴</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>ドーム型</strong></td><td>◎ しやすい</td><td>○ 標準的</td><td>△ タープ併用が安心</td><td>初心者でも扱いやすい定番</td></tr>
                  <tr><td><strong>2ルーム型</strong></td><td>△ やや手間がかかる</td><td>◎ とても広い</td><td>◎ 快適</td><td>リビング一体型で快適性が高い</td></tr>
                  <tr><td><strong>トンネル型</strong></td><td>○ 慣れると簡単</td><td>◎ とても広い</td><td>◎ 快適</td><td>天井が高く空間を広く使える</td></tr>
                  <tr><td><strong>ワンポール型</strong></td><td>◎ しやすい</td><td>○ 中央は広い</td><td>○ タープ併用が便利</td><td>設営がシンプルでおしゃれ</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function renderTentSelectionGuideHtml() {
      return `
        <div class="topic-detail">
          <p class="visual-intro">
            テントを選ぶときは、<strong>「広さ・設営のしやすさ・雨への強さ・通気性」</strong>を確認しましょう。
          </p>

          <div class="tent-guide-block">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">1</span>
              <span>人数と広さで選ぶ（使用人数＋1〜2人用が目安）</span>
            </h4>
            <div class="site-compare-wrap">
              <table class="site-compare-table">
                <thead>
                  <tr><th style="width:36%;">家族構成</th><th>おすすめのテントサイズ目安</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>大人2人 ＋ 子ども1人</strong></td><td>4〜5人用</td></tr>
                  <tr><td><strong>大人2人 ＋ 子ども2人</strong></td><td>5〜6人用</td></tr>
                  <tr><td><strong>大人2人 ＋ 子ども3人</strong></td><td>6人用以上、または大型2ルームテント</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="tent-guide-block">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">2</span>
              <span>耐水圧・通気性と、知っておきたいテントの基本用語</span>
            </h4>
            <div class="tent-terms-grid">
              <div class="tent-term-card">
                <img class="tent-term-img" src="image/step2/step2-5.jpg" alt="雨粒を弾くテント生地・耐水圧のイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Water+Resistance'" />
                <div class="tent-term-body">
                  <h5 class="tent-term-title">☔ 耐水圧（1,500mm〜2,000mmが目安）</h5>
                  <p class="tent-term-desc">生地がどれくらいの水圧に耐えられるかを示す数値。高すぎると通気性が落ちて結露しやすくなるためバランスが大切です。</p>
                </div>
              </div>
              <div class="tent-term-card">
                <img class="tent-term-img" src="image/step2/step2-6.jpg" alt="風通しの良いテント・ベンチレーションのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Ventilation'" />
                <div class="tent-term-body">
                  <h5 class="tent-term-title">🌬️ ベンチレーション（換気口）＆メッシュ</h5>
                  <p class="tent-term-desc">虫を防ぎながら風を通す仕組み。夏場の蒸れ防止だけでなく、朝晩の結露軽減にも役立ちます。</p>
                </div>
              </div>
              <div class="tent-term-card">
                <img class="tent-term-img" src="image/step2/step2-7.jpg" alt="テント前室の屋根付きスペースのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Tent+Vestibule'" />
                <div class="tent-term-body">
                  <h5 class="tent-term-title">👟 前室（ぜんしつ）の有無と広さ</h5>
                  <p class="tent-term-desc">寝室の入り口前にある屋根付きスペース。靴やクーラーボックスを雨や夜露から守り、寝室への砂持ち込みも防ぎます。</p>
                </div>
              </div>
              <div class="tent-term-card">
                <img class="tent-term-img" src="image/step2/step2-8.jpg" alt="二重構造のインナーテントのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Inner+Tent'" />
                <div class="tent-term-body">
                  <h5 class="tent-term-title">⛺ インナーテント（二重構造）</h5>
                  <p class="tent-term-desc">外側のフライシートの内側に吊り下げて使う寝室部分。断熱性が高まり、虫の侵入や結露の水滴も防ぎます。</p>
                </div>
              </div>
            </div>
          </div>

          <div class="tent-guide-block" style="margin-bottom: 0;">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">3</span>
              <span>素材の特徴（ポリエステル vs TC素材）</span>
            </h4>
            <div class="tent-material-grid">
              <div class="tent-material-card">
                <span class="tent-material-badge">初心者・雨天に強い</span>
                <h5 class="tent-material-title">ポリエステル素材</h5>
                <p class="tent-material-desc">軽くて扱いやすく、雨に濡れても乾きやすいのが特徴。初めてテントを購入する家庭に向いています。</p>
              </div>
              <div class="tent-material-card">
                <span class="tent-material-badge is-tc">遮光性・焚き火に強い</span>
                <h5 class="tent-material-title">TC素材（ポリコットン）</h5>
                <p class="tent-material-desc">濃い日陰をつくりやすく結露しにくい反面、重くて乾きにくい性質があります。</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderKidsBeddingGuideHtml() {
      return `
        <div class="topic-detail">
          <p class="visual-intro">
            快適な睡眠のためには、体を温める<strong>「シュラフ（寝袋）」</strong>と、地面の硬さや冷気を和らげる<strong>「マット」</strong>の2つが重要です。
          </p>

          <div class="tent-guide-block">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">1</span>
              <span>シュラフとマットの選び方</span>
            </h4>
            <div class="tent-material-grid">
              <div class="tent-material-card has-photo">
                <img class="tent-material-img" src="image/step2/step2-9.jpg" alt="親子でゆったり眠れる封筒型シュラフのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x260/eeebe3/57544e?text=Envelope+Sleeping+Bag'" />
                <div class="tent-material-body">
                  <span class="tent-material-badge">子連れ定番</span>
                  <h5 class="tent-material-title" style="margin-top:6px;">封筒型シュラフ（化繊中綿）</h5>
                  <p class="tent-material-desc">布団のようにゆったり寝返りでき、同じ製品同士を連結して親子で一緒に眠れます。自宅の洗濯機で洗えるタイプが安心です。</p>
                </div>
              </div>
              <div class="tent-material-card has-photo">
                <img class="tent-material-img" src="image/step2/step2-10.jpg" alt="防寒性に優れたマミー型シュラフのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x260/eeebe3/57544e?text=Mummy+Sleeping+Bag'" />
                <div class="tent-material-body">
                  <span class="tent-material-badge is-tc">秋冬・防寒重視</span>
                  <h5 class="tent-material-title" style="margin-top:6px;">マミー型シュラフ</h5>
                  <p class="tent-material-desc">頭から足まで体にフィットし暖かい空気を逃がしません。寒い時期や小学生以上の子どもに向いています。</p>
                </div>
              </div>
            </div>
            <div class="tent-check-box">
              <p class="tent-check-box-title">🛏️ 地面の硬さ・底冷えを防ぐ3種類のマット</p>
              <ul class="tent-term-list">
                <li><strong>フォームマット（銀マット）：</strong>広げるだけですぐ使え、パンクの心配がない初心者向け定番。</li>
                <li><strong>インフレーターマット：</strong>バルブを開くと自動で膨らみ、クッション性と断熱性に優れたファミリー人気No.1。</li>
                <li><strong>エアマット：</strong>厚みがありコンパクトに収納可能。空気入れとパンク対策をして使用します。</li>
              </ul>
            </div>
          </div>

          <div class="visual-tip-callout">
            <p class="visual-tip-label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              <span>CAMP BASE おすすめ3パターン</span>
            </p>
            <ul class="tent-term-list" style="margin-top:6px;">
              <li><strong>① 小さな子ども向け：</strong> 連結できる封筒型シュラフ ＋ 幅広マット（添い寝・寝返りも安心）</li>
              <li><strong>② 家族で快適に寝たい人向け：</strong> 化繊の封筒型 ＋ インフレーターマット（寝心地と手入れの良さ両立）</li>
              <li><strong>③ 寒い時期も行きたい人向け：</strong> 気温に合ったマミー型 ＋ 断熱性の高い厚手マット（底冷え・防寒重視）</li>
            </ul>
          </div>
        </div>
      `;
    }

    function renderTableChairGuideHtml() {
      return `
        <div class="topic-detail">
          <p class="visual-intro">
            テーブルとチェアは<strong>「天板の高さ」と「座面高」の差が25〜30cm前後</strong>になる組み合わせを選ぶと、子どもも大人も食事しやすくなります。
          </p>

          <div class="tent-guide-block">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">1</span>
              <span>家族人数別のテーブル幅目安（1人あたり幅60cm基準）</span>
            </h4>
            <div class="site-compare-wrap">
              <table class="site-compare-table">
                <thead>
                  <tr><th style="width:42%;">家族構成</th><th>テーブル幅の目安</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>大人2人</strong></td><td>60〜90cm</td></tr>
                  <tr><td><strong>大人2人 ＋ 子ども1人</strong></td><td>90〜120cm</td></tr>
                  <tr><td><strong>大人2人 ＋ 子ども2人</strong></td><td>120〜150cm</td></tr>
                  <tr><td><strong>大人2人 ＋ 子ども3人</strong></td><td>150cm以上</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="tent-guide-block">
            <h4 class="tent-guide-heading">
              <span class="tent-guide-num font-manrope">2</span>
              <span>スタイル別の特徴と選び方</span>
            </h4>
            <div class="ground-compare-grid">
              <div class="ground-card">
                <img class="ground-card-img" src="image/step2/step2-11.png" alt="ハイスタイルのキャンプテーブル・チェアのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=High+Style'" />
                <div class="ground-card-body">
                  <div class="ground-card-head">
                    <h5 class="ground-card-title">ハイスタイル</h5>
                    <span class="ground-tag-warn">食事・調理重視</span>
                  </div>
                  <p class="ground-card-text">普段のダイニングに近い感覚で使え、食事や調理がしやすいスタイルです。立ち座りもしやすく、大人の作業効率を重視したい家族に向いています。</p>
                </div>
              </div>
              <div class="ground-card">
                <img class="ground-card-img" src="image/step2/step2-12.png" alt="ロースタイルでくつろぐキャンプのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Low+Style'" />
                <div class="ground-card-body">
                  <div class="ground-card-head">
                    <h5 class="ground-card-title">ロースタイル</h5>
                    <span class="ground-tag-best">子連れ人気No.1</span>
                  </div>
                  <p class="ground-card-text">地面に近く小さな子どもも自分で乗り降りしやすいスタイルです。転落の心配が少なく、焚き火を囲んでゆったりくつろぐのにも最適です。</p>
                </div>
              </div>
              <div class="ground-card">
                <img class="ground-card-img" src="image/step2/step2-13.png" alt="ミドルスタイルのキャンプテーブル・チェアのイメージ" loading="lazy" onerror="this.src='https://placehold.co/600x250/eeebe3/57544e?text=Middle+Style'" />
                <div class="ground-card-body">
                  <div class="ground-card-head">
                    <h5 class="ground-card-title">ミドルスタイル</h5>
                    <span class="ground-tag-warn">バランス型</span>
                  </div>
                  <p class="ground-card-text">食事のしやすさとリラックス感のちょうど中間バランスをとれるスタイルです。立ち上がりとくつろぎの両方をほどよく両立したい家庭に合います。</p>
                </div>
              </div>
            </div>
            <div class="bed-season-warn">
              <strong>⚠️ 安全ポイント：</strong> キッズチェアは「足が地面や足置きに届くか」「折りたたみ部分に指を挟まないか」「耐荷重・安定感」を必ず確認しましょう。
            </div>
          </div>
        </div>
      `;
    }

    function renderMealCardsTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="meal-cards-grid">
            ${topic.cards
              .map(
                (card) => `
              <div class="meal-dish-card">
                <img class="meal-dish-img" src="${card.image}" alt="${card.title}" loading="lazy" />
                <div class="meal-dish-body">
                  <div class="meal-dish-top">
                    <span class="meal-dish-badge">${card.badge}</span>
                    <span class="meal-dish-source">${card.source}</span>
                  </div>
                  <h4 class="meal-dish-title">${card.title}</h4>
                  <p class="meal-dish-desc">${card.desc}</p>
                  <div class="meal-dish-tip"><strong>ポイント：</strong>${card.tip}</div>
                  ${
                    card.recipeUrl
                      ? `<a href="${card.recipeUrl}" target="_blank" rel="noopener noreferrer" class="meal-recipe-link">
                          <span>${card.recipeLabel || "レシピを見る"}</span>
                          <span aria-hidden="true">&#8599;</span>
                        </a>`
                      : ""
                  }
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          ${topic.sourceNote ? `<p class="tent-compare-note">${topic.sourceNote}</p>` : ""}
        </div>
      `;
    }

    function renderPlayCategoryTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="meal-cards-grid">
            ${topic.cards
              .map(
                (card) => `
              <div class="meal-dish-card">
                <img class="meal-dish-img" src="${card.image}" alt="${card.title}" loading="lazy" />
                <div class="meal-dish-body">
                  <div class="meal-dish-top">
                    <span class="meal-dish-badge">${card.badge}</span>
                  </div>
                  <h4 class="meal-dish-title">${card.title}</h4>
                  <p class="meal-dish-desc">${card.desc}</p>
                  <div class="play-meta-badges">
                    <span class="play-meta-pill">${card.prep}</span>
                    <span class="play-meta-pill is-age">${card.age}</span>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function renderPlayAgeTableTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="site-compare-wrap">
            <table class="site-compare-table">
              <thead>
                <tr><th style="width: 32%;">年齢の目安</th><th>おすすめの遊び・体験</th></tr>
              </thead>
              <tbody>
                ${topic.rows.map((row) => `<tr><td><strong>${row.age}</strong></td><td>${row.plays}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${topic.note ? `<p class="tent-compare-note">${topic.note}</p>` : ""}
        </div>
      `;
    }

    function renderPlaySafetyTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <div class="extra4-box" style="background: var(--brand-red-soft); border-color: #f4c6c1;">
            <p class="extra4-heading" style="color: var(--brand-red-dark);">⚠️ 親子で思いきり遊ぶための6つの安全・準備ルール</p>
            <div class="extra4-grid">
              ${topic.rules
                .map(
                  (r, i) => `
                <div class="extra4-item" style="border-color: #f4c6c1;">
                  <p class="extra4-title">${i + 1}. ${r.title}</p>
                  <p class="extra4-desc">${r.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    function renderChallengeTabTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="challenge-4-grid">
            <div class="challenge-mini-card">
              <span class="challenge-mini-tag">CHALLENGE 1</span>
              <h5 class="challenge-mini-title">🔥 火起こしチャレンジ</h5>
              <p class="challenge-mini-desc">細い小枝から中くらいの薪へ火を育てる手順を学び、大人と一緒に焚き火起こしに挑戦！</p>
            </div>
            <div class="challenge-mini-card">
              <span class="challenge-mini-tag">CHALLENGE 2</span>
              <h5 class="challenge-mini-title">🍳 キャンプ飯チャレンジ</h5>
              <p class="challenge-mini-desc">普段家では作らないパエリアやタコスなど、世界のアウトドア料理づくりに親子で挑戦！</p>
            </div>
            <div class="challenge-mini-card">
              <span class="challenge-mini-tag">CHALLENGE 3</span>
              <h5 class="challenge-mini-title">🎨 自然工作チャレンジ</h5>
              <p class="challenge-mini-desc">拾った枝・松ぼっくり・落ち葉を組み合わせて、世界に1つだけのキャンプ記念オブジェを制作！</p>
            </div>
            <div class="challenge-mini-card">
              <span class="challenge-mini-tag">CHALLENGE 4</span>
              <h5 class="challenge-mini-title">🔦 夜の探検チャレンジ</h5>
              <p class="challenge-mini-desc">ランタンを持って夜のサイト周辺を観察。昼間とは違う虫の声や星空・星座を探してみよう！</p>
            </div>
          </div>
        </div>
      `;
    }

    function renderSafetyDetailTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="safety-topic-grid ${topic.gridCols || "is-2col"}">
            ${topic.blocks
              .map(
                (blk) => `
              <div class="safety-topic-box ${blk.isAlertBox ? "is-alert" : ""}">
                <div class="safety-topic-box-head">
                  ${blk.badge ? `<span class="safety-topic-badge ${blk.badgeType || ""}">${blk.badge}</span>` : ""}
                  <h4 class="safety-topic-box-title">${blk.title}</h4>
                </div>
                <ul class="safety-topic-list">
                  ${blk.items.map((item) => `<li>${item}</li>`).join("")}
                </ul>
                ${blk.note ? `<p class="safety-topic-note">💡 ${blk.note}</p>` : ""}
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function renderScheduleOverviewTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="timing-table-box">
            <p class="timing-table-title">${topic.scheduleTitle}</p>
            <table class="timing-quick-table">
              <thead>
                <tr>
                  <th style="width: 32%;">時間帯の目安</th>
                  <th>やること・撤収の流れ</th>
                </tr>
              </thead>
              <tbody>
                ${topic.scheduleRows
                  .map(
                    (row) => `
                  <tr>
                    <td><span class="timing-badge font-manrope">${row.time}</span></td>
                    <td>${row.action}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="tent-check-box">
            <p class="tent-check-box-title">✨ スケジュール調整の注意点・ポイント</p>
            <ul class="tent-term-list">
              ${topic.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;
    }

    function renderTeardownStepsTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="safety-topic-grid is-2col">
            <div class="safety-topic-box is-green">
              <div class="safety-topic-box-head">
                <span class="safety-topic-badge">8ステップ</span>
                <h4 class="safety-topic-box-title">撤収の順番（1〜8）</h4>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${topic.steps
                  .map(
                    (st) => `
                  <div style="display:flex;align-items:center;gap:8px;background:#ffffff;border:1px solid #d4e7dc;border-radius:8px;padding:7px 10px;">
                    <span class="smooth7-num font-manrope" style="width:22px;height:22px;font-size:0.75rem;background:var(--accent-green);">${st.num}</span>
                    <span style="font-size:0.92rem;font-weight:700;color:var(--text-main);">${st.text}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="safety-topic-box">
                <div class="safety-topic-box-head">
                  <span class="safety-topic-badge is-amber">効率化のコツ</span>
                  <h4 class="safety-topic-box-title">片付けのポイント</h4>
                </div>
                <ul class="safety-topic-list">
                  ${topic.tips.map((tp) => `<li>${tp}</li>`).join("")}
                </ul>
              </div>
              ${
                topic.safetyRules
                  ? `<div class="safety-topic-box is-alert">
                      <div class="safety-topic-box-head">
                        <span class="safety-topic-badge is-red">子連れ必須</span>
                        <h4 class="safety-topic-box-title">撤収作業中の子どもの安全対策</h4>
                      </div>
                      <ul class="safety-topic-list">
                        ${topic.safetyRules.map((sr) => `<li>${sr}</li>`).join("")}
                      </ul>
                    </div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    }

    function renderMaintenanceTableTopicHtml(topic) {
      return `
        <div class="topic-detail">
          <p class="visual-intro">${topic.intro}</p>
          <div class="site-compare-wrap">
            <table class="site-compare-table">
              <thead>
                <tr><th style="width: 34%;">道具</th><th>手入れ方法</th></tr>
              </thead>
              <tbody>
                ${topic.rows.map((r) => `<tr><td><strong>${r.item}</strong></td><td>${r.care}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${topic.note ? `<p class="tent-compare-note">${topic.note}</p>` : ""}
        </div>
      `;
    }

    function renderTopicContent(topic) {
      if (topic.isAgePrepWidget) return renderAgePrepWidgetHtml();
      if (topic.isCampsiteGuide) return renderCampsiteGuideHtml();
      if (topic.isScheduleTipsGuide) return renderScheduleTipsGuideHtml();
      if (topic.isTentTypesGuide) return renderTentTypesGuideHtml();
      if (topic.isTentSelectionGuide) return renderTentSelectionGuideHtml();
      if (topic.isKidsBeddingGuide) return renderKidsBeddingGuideHtml();
      if (topic.isTableChairGuide) return renderTableChairGuideHtml();
      if (topic.isMealCardsTopic) return renderMealCardsTopicHtml(topic);
      if (topic.isPlayCategoryTopic) return renderPlayCategoryTopicHtml(topic);
      if (topic.isPlayAgeTableTopic) return renderPlayAgeTableTopicHtml(topic);
      if (topic.isPlaySafetyTopic) return renderPlaySafetyTopicHtml(topic);
      if (topic.isChallengeTabTopic) return renderChallengeTabTopicHtml(topic);
      if (topic.isSafetyDetailTopic) return renderSafetyDetailTopicHtml(topic);
      if (topic.isScheduleOverviewTopic) return renderScheduleOverviewTopicHtml(topic);
      if (topic.isTeardownStepsTopic) return renderTeardownStepsTopicHtml(topic);
      if (topic.isMaintenanceTableTopic) return renderMaintenanceTableTopicHtml(topic);

      if (!topic.visualLayout) {
        return `<div class="topic-detail">${topic.detail}</div>`;
      }

      const vl = topic.visualLayout;
      return `
        <div class="topic-detail">
          <p class="visual-intro">${vl.intro}</p>
          <div class="visual-cards-grid">
            ${vl.cards
              .map(
                (card) => `
              <div class="visual-point-card">
                <img class="visual-point-img" src="${card.image}" alt="${card.title}" loading="lazy" />
                <div class="visual-point-body">
                  <p class="visual-point-title">${card.title}</p>
                  <p class="visual-point-caption">${card.caption}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="visual-tip-callout">
            <p class="visual-tip-label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="0.8"/></svg>
              <span>${vl.tipTitle}</span>
            </p>
            <p class="visual-tip-text">${vl.tipBody}</p>
          </div>
        </div>
      `;
    }

    function renderFamilySections() {
      const root = document.getElementById("familySectionsRoot");
      if (!root) return;

      root.innerHTML = FAMILY_STEPS.map((step) => {
        const ecHtml = step.ecProducts
          ? `
            <div class="ec-showcase">
              <h3 class="ec-showcase-head">🛒 家族向けおすすめキャンプ用品（EC・メーカー連携例）</h3>
              <div class="ec-grid">
                ${step.ecProducts
                  .map(
                    (p) => `
                  <div class="ec-product-card">
                    <img class="ec-product-img" src="${p.image}" alt="${p.name}" loading="lazy" />
                    <div class="ec-product-body">
                      <span class="ec-tag">${p.tag}</span>
                      <h4 class="ec-name">${p.name}</h4>
                      <p class="ec-desc">${p.desc}</p>
                      <button type="button" class="ec-link-btn" data-ec-item="${p.name}">詳細・取扱サイトを見る</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
          : "";

        const pillarsHtml = step.playPillars
          ? `
            <div class="play-pillar-grid">
              ${step.playPillars
                .map(
                  (pl) => `
                <div class="play-pillar-card">
                  <span class="play-pillar-num font-manrope">${pl.num}</span>
                  <h3 class="play-pillar-title">${pl.title}</h3>
                  <p class="play-pillar-desc">${pl.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
          `
          : "";

        return `
          <article class="family-card" id="${step.id}">
            <div class="family-card-media">
              <img class="family-card-img" src="${step.image}" alt="${step.title}" loading="lazy" />
              <span class="step-badge font-manrope">STEP ${step.num}</span>
              ${step.hasExperienceBadge ? `<span class="diff-badge">★ 体験型コンテンツ付き</span>` : ""}
            </div>
            <div class="family-card-body">
              <h2 class="family-card-title">${step.title}</h2>
              <p class="family-card-lead">${step.lead}</p>
              ${renderVoicesHtml(step.id)}

              <div class="topic-list">
                ${step.topics
                  .map(
                    (t, idx) => `
                  <details class="topic-item" id="${step.id}-topic-${idx}">
                    <summary class="topic-summary">
                      <span class="topic-title-wrap">
                        <span class="topic-icon-box">${TOPIC_ICONS[t.icon] || TOPIC_ICONS.info}</span>
                        <span class="topic-heading-group">
                          <span class="topic-main-title">${t.title}</span>
                          ${t.summary ? `<span class="topic-sub-summary">${t.summary}</span>` : ""}
                        </span>
                      </span>
                      <span class="topic-arrow font-manrope">&#9660;</span>
                    </summary>
                    ${renderTopicContent(t)}
                    <div style="padding: 0 12px 14px;">
                      <div class="accordion-close-bar" style="margin-top: 4px;">
                        <button type="button" class="accordion-close-btn" data-close-accordion>
                          <span>この項目を閉じる</span>
                          <span class="font-manrope">&#9650;</span>
                        </button>
                      </div>
                    </div>
                  </details>
                `
                  )
                  .join("")}
              </div>

              ${ecHtml}
            </div>
          </article>
        `;
      }).join("");

      root.querySelectorAll("[data-ec-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const itemName = btn.getAttribute("data-ec-item");
          showToast(`「${itemName}」のショップページ（サンプル）を表示しました`);
        });
      });

      initAgePrepWidget();
    }

    function renderChecklist() {
      const root = document.getElementById("checklistRoot");
      const progressEl = document.getElementById("checklistProgress");
      if (!root) return;

      const storageKey = "camp_base_family_checklist_v1";
      let savedState = {};
      try {
        savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
      } catch (e) {
        savedState = {};
      }

      const allItems = CHECKLIST_DATA.flatMap((g) => g.items);

      function updateProgress() {
        const doneCount = allItems.filter((item) => savedState[item.id]).length;
        if (progressEl) {
          progressEl.textContent = `${doneCount} / ${allItems.length} 完了`;
        }
      }

      root.innerHTML = CHECKLIST_DATA.map(
        (group) => `
        <div class="check-group">
          <span class="priority-badge ${group.badgeClass}">${group.priority}</span>
          ${group.items
            .map((item) => {
              const isChecked = !!savedState[item.id];
              return `
                <label class="check-row ${isChecked ? "is-checked" : ""}">
                  <input type="checkbox" data-check-id="${item.id}" ${isChecked ? "checked" : ""} />
                  <span>${item.label}</span>
                </label>
              `;
            })
            .join("")}
        </div>
      `
      ).join("");

      root.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.getAttribute("data-check-id");
          savedState[id] = cb.checked;
          cb.closest(".check-row").classList.toggle("is-checked", cb.checked);
          try {
            localStorage.setItem(storageKey, JSON.stringify(savedState));
          } catch (e) {}
          updateProgress();
        });
      });

      updateProgress();
    }

    function renderSafetyGuidelines() {
      const top10Root = document.getElementById("safetyTop10Root");
      const phasesRoot = document.getElementById("safetyPhasesRoot");
      const sourcesRoot = document.getElementById("safetySourcesRoot");

      if (top10Root) {
        const top10Item = (item) => `
          <div class="safety-top10-item">
            <div class="safety-rank-wrap">
              <span class="safety-rank-num font-manrope ${item.rank <= 3 ? "is-top3" : ""}">${item.rank}</span>
              <span class="safety-rank-text">${item.text}</span>
            </div>
            <span class="safety-reason-tag">${item.reason}</span>
          </div>
        `;
        top10Root.innerHTML =
          SAFETY_TOP10.slice(0, 5).map(top10Item).join("") +
          `<details class="more-fold top10-more">
            <summary>残りの5つを見る</summary>
            <div class="safety-top10-grid">${SAFETY_TOP10.slice(5).map(top10Item).join("")}</div>
          </details>`;
      }

      if (phasesRoot) {
        phasesRoot.innerHTML = SAFETY_PHASES.map(
          (p) => `
          <details class="safety-phase-card">
            <summary class="safety-phase-summary">
              <span><span class="safety-phase-badge">${p.phase}</span>${p.title}</span>
              <span class="topic-arrow font-manrope">&#9660;</span>
            </summary>
            <div class="safety-phase-body">
              ${p.blocks
                .map(
                  (b) => `
                <div class="safety-subblock">
                  <h4 class="safety-subblock-title">${b.subTitle}</h4>
                  <ul class="safety-subblock-list">
                    ${b.items.map((li) => `<li>${li}</li>`).join("")}
                  </ul>
                </div>
              `
                )
                .join("")}
            </div>
            <div style="padding: 0 12px 12px;">
              <div class="accordion-close-bar" style="margin-top: 2px;">
                <button type="button" class="accordion-close-btn" data-close-accordion>
                  <span>この項目を閉じる</span>
                  <span class="font-manrope">&#9650;</span>
                </button>
              </div>
            </div>
          </details>
        `
        ).join("");
      }

      if (sourcesRoot) {
        sourcesRoot.innerHTML = SAFETY_SOURCES.map(
          (s) => `
          <div class="safety-source-group">
            <strong>${s.group}</strong>
            <ul>
              ${s.items.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </div>
        `
        ).join("");
      }
    }

    function initAccordionCloseButtons() {
      document.addEventListener("click", (e) => {
        const closeBtn = e.target.closest("[data-close-accordion]");
        if (closeBtn) {
          const detailsEl = closeBtn.closest("details");
          if (detailsEl) {
            detailsEl.removeAttribute("open");
            detailsEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
          return;
        }

        const sleepBtn = e.target.closest("[data-sleep-toggle]");
        if (sleepBtn) {
          const card = sleepBtn.closest(".sleep-compact-card");
          if (card) {
            const isOpen = card.classList.toggle("is-open");
            sleepBtn.setAttribute("aria-expanded", String(isOpen));
            sleepBtn.innerHTML = isOpen
              ? `<span>閉じる</span><span class="font-manrope">&#9650;</span>`
              : `<span>詳しく見る</span><span class="font-manrope">&#9660;</span>`;
          }
        }
      });
    }

    function initStepTopicDrawer() {
      const drawer = document.getElementById("stepDrawer");
      const backdrop = document.getElementById("stepDrawerBackdrop");
      const openBtn = document.getElementById("openStepDrawerBtn");
      const closeBtn = document.getElementById("closeStepDrawerBtn");
      const bodyEl = document.getElementById("stepDrawerBody");
      if (!drawer || !backdrop || !openBtn || !closeBtn || !bodyEl) return;

      bodyEl.innerHTML = FAMILY_STEPS.map(
        (step) => `
        <div class="drawer-step-group" data-drawer-group="${step.id}">
          <a href="#${step.id}" class="drawer-step-heading" data-drawer-target="${step.id}">
            <span>${step.title}</span>
          </a>
          <ul class="drawer-topic-list">
            ${step.topics
              .map(
                (t, idx) => `
              <li>
                <a href="#${step.id}-topic-${idx}" class="drawer-topic-link" data-drawer-topic="${step.id}-topic-${idx}">
                  ・${t.title}
                </a>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `
      ).join("");

      function updateDrawerHighlight(scrollIntoDrawer = false) {
        const triggerLine = window.innerHeight * 0.35;
        let activeStepId = FAMILY_STEPS[0].id;

        FAMILY_STEPS.forEach((step) => {
          const stepEl = document.getElementById(step.id);
          if (stepEl) {
            const rect = stepEl.getBoundingClientRect();
            if (rect.top <= triggerLine) {
              activeStepId = step.id;
            }
          }
        });

        let activeTopicId = null;
        const activeStepObj = FAMILY_STEPS.find((s) => s.id === activeStepId);
        if (activeStepObj) {
          activeStepObj.topics.forEach((_, idx) => {
            const tid = `${activeStepId}-topic-${idx}`;
            const tEl = document.getElementById(tid);
            if (tEl) {
              const rect = tEl.getBoundingClientRect();
              if (rect.top <= triggerLine + 60) {
                activeTopicId = tid;
              }
            }
          });
          if (!activeTopicId) {
            activeTopicId = `${activeStepId}-topic-0`;
          }
        }

        bodyEl.querySelectorAll(".drawer-step-group").forEach((grp) => {
          const isMatch = grp.getAttribute("data-drawer-group") === activeStepId;
          grp.classList.toggle("is-current", isMatch);
        });

        bodyEl.querySelectorAll(".drawer-step-heading").forEach((hd) => {
          const isMatch = hd.getAttribute("data-drawer-target") === activeStepId;
          hd.classList.toggle("is-current", isMatch);
          const oldBadge = hd.querySelector(".drawer-now-badge");
          if (isMatch && !oldBadge) {
            const badge = document.createElement("span");
            badge.className = "drawer-now-badge";
            badge.textContent = "閲覧中";
            hd.appendChild(badge);
          } else if (!isMatch && oldBadge) {
            oldBadge.remove();
          }
        });

        let currentTopicLinkEl = null;
        bodyEl.querySelectorAll(".drawer-topic-link").forEach((lnk) => {
          const isMatch = lnk.getAttribute("data-drawer-topic") === activeTopicId;
          lnk.classList.toggle("is-current", isMatch);
          if (isMatch) currentTopicLinkEl = lnk;
        });

        if (scrollIntoDrawer && currentTopicLinkEl) {
          currentTopicLinkEl.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }

      window.addEventListener("scroll", () => updateDrawerHighlight(false), { passive: true });
      updateDrawerHighlight(false);

      function setDrawerOpen(isOpen) {
        if (isOpen) {
          updateDrawerHighlight(false);
        }
        drawer.classList.toggle("is-open", isOpen);
        backdrop.classList.toggle("is-open", isOpen);
        drawer.setAttribute("aria-hidden", String(!isOpen));
        backdrop.setAttribute("aria-hidden", String(!isOpen));
        openBtn.setAttribute("aria-expanded", String(isOpen));
        if (isOpen) {
          openBtn.classList.remove("is-intro-blink");
          setTimeout(() => updateDrawerHighlight(true), 120);
        }
      }


      openBtn.addEventListener("click", () => setDrawerOpen(true));
      closeBtn.addEventListener("click", () => setDrawerOpen(false));
      backdrop.addEventListener("click", () => setDrawerOpen(false));

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawerOpen(false);
        }
      });

      bodyEl.addEventListener("click", (e) => {
        const topicLink = e.target.closest("[data-drawer-topic]");
        if (topicLink) {
          const targetId = topicLink.getAttribute("data-drawer-topic");
          const detailsEl = document.getElementById(targetId);
          if (detailsEl && detailsEl.tagName === "DETAILS") {
            detailsEl.setAttribute("open", "");
          }
          setDrawerOpen(false);
          setTimeout(() => updateDrawerHighlight(false), 350);
          return;
        }

        const stepLink = e.target.closest("[data-drawer-target]");
        if (stepLink) {
          setDrawerOpen(false);
          setTimeout(() => updateDrawerHighlight(false), 350);
        }
      });
    }

    document.addEventListener("DOMContentLoaded", () => {
      initPromoCarousel();
      renderSidebarToc();
      renderFamilySections();
      renderChecklist();
      renderSafetyGuidelines();
      initAccordionCloseButtons();
      initStepTopicDrawer();
    });