import { useState } from "react";

const gameData = {
  meta: {
    title: "ハーフマラソンクエスト",
    subtitle: "初心者ランナーの挑戦"
  },
  initialStats: {
    leg: 100,
    gut: 100,
    foc: 100,
    mor: 100
  },
  events: [
    {
      id: "h1",
      title: "H1: 前日夜 - 準備の儀式",
      distance: "前日",
      description: "明日は初めてのハーフマラソン。装備、補給、睡眠...準備は万全だろうか？",
      icon: "🌙",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "前日夜は「早寝」が鉄則です。\n\n初マラソンでは緊張や興奮で準備を何度も確認したくなりますが、実は「前々日までに準備を終わらせて前日夜は何もせず寝る」のがベスト。\n\n睡眠不足は当日のパフォーマンスに直結します。理想は普段より1時間早い就寝です。"
      },
      choices: [
        {
          text: "早めに寝る",
          label: "A: 早寝",
          effect: { leg: 0, gut: 0, foc: 10, mor: 10 },
          result: "22時に布団に入った。明日への期待と不安が入り混じるが、目を閉じる。「準備万端だ。明日は楽しもう」",
          resultIcon: "✅",
          tags: ["Alea"]
        },
        {
          text: "準備だけして夜更かし",
          label: "B: 準備＋夜更かし",
          effect: { leg: 0, gut: 0, foc: -5, mor: 0 },
          result: "装備を念入りにチェックし、補給食を並べ直し...気づけば深夜2時。「ちゃんと準備したから大丈夫...だよね？」",
          resultIcon: "⚠️",
          tags: ["Alea"]
        },
        {
          text: "何もせず寝落ち",
          label: "C: 無準備",
          effect: { leg: 0, gut: 0, foc: 0, mor: -5 },
          result: "「まあ、なんとかなるでしょ」何も準備せず、そのまま寝落ち。...果たして明日、何が起こるだろうか？",
          resultIcon: "💤",
          tags: ["Alea"],
          special: "当日トラブル率上昇"
        }
      ]
    },
    {
      id: "h2",
      title: "H2: 当日朝 - 朝食の分岐",
      distance: "当日朝",
      description: "レース3時間前。朝食をどうする？",
      icon: "🍚",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "レース3時間前の朝食は「いつも通り」が基本です。\n\n当日に新しいものを試すのは厳禁。胃腸が慣れていないものは、レース中のトラブルにつながります。\n\n食べすぎも食べなさすぎもNG。普段の朝食と同じ量・内容で、消化の良いものを選びましょう。"
      },
      choices: [
        {
          text: "いつもの量を食べる",
          label: "A: 通常量",
          effect: { leg: 0, gut: 0, foc: 0, mor: 5 },
          result: "普段通りのご飯とみそ汁。胃腸が落ち着いている。",
          resultIcon: "✅",
          tags: ["Alea"]
        },
        {
          text: "張り切って食べすぎる",
          label: "B: 食べすぎ",
          effect: { leg: 0, gut: -10, foc: 0, mor: 0 },
          result: "「エネルギー満タンだ！」...しかし胃が重い。",
          resultIcon: "⚠️",
          tags: ["Alea"]
        },
        {
          text: "緊張で食べられない",
          label: "C: 食べない",
          effect: { leg: 0, gut: 0, foc: 0, mor: -5 },
          result: "緊張でのどを通らない...不安が募る。",
          resultIcon: "😰",
          tags: ["Alea"]
        }
      ]
    },
    {
      id: "h3",
      title: "H3: 会場 - トイレ列の試練",
      distance: "会場",
      description: "スタート30分前。トイレには長蛇の列...どうする？",
      icon: "🚻",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "「早め行動」が最強のトイレ対策です。\n\nスタート1時間前には会場入りし、余裕を持ってトイレを済ませる。これだけで当日のストレスが激減します。\n\nレース中にトイレに行くのは時間ロスだけでなく、ペースの乱れにもつながります。スタート前に必ず済ませましょう。"
      },
      choices: [
        {
          text: "並ぶ（時間消費）",
          label: "A: 並ぶ",
          effect: { leg: 0, gut: 0, foc: 0, mor: 10 },
          result: "20分待ったが、スッキリした。安心してスタートラインへ。",
          resultIcon: "✅",
          tags: ["Agon"]
        },
        {
          text: "諦めて整列優先",
          label: "B: 整列優先",
          effect: { leg: 0, gut: 0, foc: -5, mor: -10 },
          result: "「走り出せば大丈夫...だよね？」不安を抱えたままスタートラインへ。",
          resultIcon: "⚠️",
          tags: ["Agon"],
          special: "レース中リスク"
        },
        {
          text: "早めに行動して余裕確保",
          label: "C: 早め行動",
          effect: { leg: 0, gut: 0, foc: 5, mor: 15 },
          result: "スタート1時間前に到着し、余裕でトイレを済ませた。「準備万端だ！」",
          resultIcon: "🎯",
          tags: ["Agon"],
          unlockSkill: "toilet_skill"
        }
      ]
    },
    {
      id: "h4",
      title: "H4: 整列 - 防寒の罠",
      distance: "整列",
      description: "2月の朝、スタート待機中。冷たい風が吹いている。体温管理をどうする？",
      icon: "🧥",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "スタート待機中の「防寒」は重要です。\n\n使い捨てのレインコートやゴミ袋を活用するランナーが多数。スタート直前に脱いで捨てられるため、荷物にならず体温も保てます。\n\n体が冷えると筋肉が硬直し、スタート直後のパフォーマンスに影響します。100円ショップのアイテムで十分なので、必ず持参しましょう。"
      },
      choices: [
        {
          text: "使い捨て防寒着で待つ",
          label: "A: 防寒着",
          effect: { leg: 5, gut: 0, foc: 0, mor: 5 },
          result: "100円ショップのレインコートを羽織る。体が冷えず、脚の筋肉も温存できた。",
          resultIcon: "✅",
          tags: ["Mimicry"]
        },
        {
          text: "我慢して薄着で待つ",
          label: "B: 我慢",
          effect: { leg: -10, gut: 0, foc: 0, mor: -5 },
          result: "「荷物になるし...」寒さで体が硬直してきた。スタート前から脚が重い。",
          resultIcon: "❄️",
          tags: ["Mimicry"]
        },
        {
          text: "直前まで軽く動き続ける",
          label: "C: 動いて温める",
          effect: { leg: 0, gut: 0, foc: 5, mor: 0 },
          result: "その場で足踏み、屈伸。体が温まり、集中力も高まってきた。",
          resultIcon: "🔥",
          tags: ["Mimicry"]
        }
      ]
    },
    {
      id: "h5",
      title: "H5: 0-3km - 興奮バフの誘惑",
      distance: "0-3km",
      description: "スタート！周りのランナーがどんどん前に出ていく。ついていきたくなる...",
      icon: "🎉",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "スタート直後は「抑える」が基本です。\n\n周りのランナーに流されて速く走りたくなりますが、最初の3kmで飛ばしすぎると後半に必ず響きます。\n\n「遅いかな？」と感じるくらいが、初マラソンでは正解。前半は貯金ではなく、後半のための「温存」です。"
      },
      choices: [
        {
          text: "抑えて自分のペースを守る",
          label: "A: 抑える",
          effect: { leg: 0, gut: 0, foc: 10, mor: 5 },
          result: "「焦るな、焦るな」と自分に言い聞かせる。計画通りのペースをキープ。",
          resultIcon: "🧘",
          tags: ["Ilinx"]
        },
        {
          text: "流れに乗って速めに入る",
          label: "B: 流れに乗る",
          effect: { leg: -15, gut: 0, foc: 0, mor: 10 },
          result: "「気持ちいい！」...しかし、後半に響くペースだ。",
          resultIcon: "⚡",
          tags: ["Ilinx"],
          special: "後半LEG消耗"
        },
        {
          text: "ちょい攻めで様子見",
          label: "C: ちょい攻め",
          effect: { leg: -5, gut: 0, foc: 0, mor: 5 },
          result: "計画より少しだけ速い。「調子良いかも？」でも油断は禁物。",
          resultIcon: "⚠️",
          tags: ["Agon"]
        }
      ]
    },
    {
      id: "h6",
      title: "H6: 5km - ペース当てクイズ",
      distance: "5km",
      description: "5kmを通過。時計と体感のズレを感じる。ペース管理をどうする？",
      icon: "⌚",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "ペース管理は「体感と時計のバランス」が理想です。\n\n時計だけに頼ると神経を使いすぎて疲れます。逆に体感だけだと、知らないうちにペースが上がっていることも。\n\n2-3kmごとに時計を確認して微調整するのがベスト。体感と数値を両方使いこなせるようになると、マラソンが格段に楽になります。"
      },
      choices: [
        {
          text: "体感だけで一定に保つ",
          label: "A: 体感重視",
          effect: { leg: 0, gut: 0, foc: -5, mor: 0 },
          result: "「このくらいかな」...だが、実際は少しずつ速くなっている。",
          resultIcon: "🤔",
          tags: ["Agon"]
        },
        {
          text: "時計に張り付いて確認",
          label: "B: 時計凝視",
          effect: { leg: 0, gut: 0, foc: -10, mor: -5 },
          result: "1kmごとに時計をチェック。神経を使いすぎて疲れてきた。",
          resultIcon: "😓",
          tags: ["Agon"]
        },
        {
          text: "たまに確認してバランス調整",
          label: "C: バランス型",
          effect: { leg: 0, gut: 0, foc: 10, mor: 5 },
          result: "2-3kmごとに時計を見て微調整。体感と数値の両方を使いこなせている！",
          resultIcon: "🎯",
          tags: ["Agon"],
          unlockSkill: "pacing_skill"
        }
      ]
    },
    {
      id: "h7",
      title: "H7: 10km - 給水の作法",
      distance: "10km",
      description: "初めての給水所。水を取るタイミング、飲み方、どうする？",
      icon: "💧",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "給水は「減速してでも確実に」が鉄則です。\n\n走りながら飲もうとすると、むせたり、こぼしたりして逆にロスが大きくなります。\n\n少し減速（歩くくらい）して、確実に水分を摂る。数秒のタイムロスより、確実な水分補給の方が重要です。"
      },
      choices: [
        {
          text: "しっかり減速して飲む",
          label: "A: 減速して確実に",
          effect: { leg: 0, gut: 5, foc: 5, mor: 0 },
          result: "歩くくらいまで減速。確実に水分補給できた。数秒のロスだが安全策。",
          resultIcon: "✅",
          tags: ["Mimicry"],
          unlockSkill: "hydration_skill"
        },
        {
          text: "走りながら飲む",
          label: "B: 走りながら",
          effect: { leg: 0, gut: -5, foc: 0, mor: -5 },
          result: "むせた！水が鼻に入って咳き込む。周りのランナーに申し訳ない...",
          resultIcon: "😵",
          tags: ["Mimicry"],
          special: "呼吸乱れ"
        },
        {
          text: "取らずにスルー",
          label: "C: スルー",
          effect: { leg: 0, gut: 0, foc: 0, mor: -10 },
          result: "「まだ大丈夫」...本当に？後半が不安になってきた。",
          resultIcon: "🤷",
          tags: ["Mimicry"]
        }
      ]
    },
    {
      id: "h8",
      title: "H8: 13-16km - 飽きの谷",
      distance: "13-16km",
      description: "同じ景色が続く...単調なペースに飽きてきた。気持ちをどう保つ？",
      icon: "😑",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "単調な区間は「集中ポイントを変える」のが有効です。\n\nフォームを意識したり、呼吸を数えたり、沿道の応援に手を振ったり。意識を向ける対象を変えることで、飽きを防げます。\n\n「あと何km」と考えると焦りが募るので、「今この1km」に集中するのがコツです。"
      },
      choices: [
        {
          text: "フォームを意識し直す",
          label: "A: フォーム意識",
          effect: { leg: 5, gut: 0, foc: 10, mor: 0 },
          result: "「腕振り、着地、呼吸」一つ一つ確認。集中力が戻ってきた。",
          resultIcon: "🎯",
          tags: ["Ilinx"]
        },
        {
          text: "音楽や景色を楽しむ",
          label: "B: 気分転換",
          effect: { leg: 0, gut: 0, foc: 0, mor: 10 },
          result: "頭の中で好きな曲を流す。沿道の応援に手を振る。気持ちが楽になった。",
          resultIcon: "🎵",
          tags: ["Ilinx"]
        },
        {
          text: "ゴールだけを見つめる",
          label: "C: ゴール凝視",
          effect: { leg: 0, gut: 0, foc: -5, mor: -10 },
          result: "「あと7km...まだ7kmもある...」焦りが募る。",
          resultIcon: "😰",
          tags: ["Ilinx"]
        }
      ]
    },
    {
      id: "h9",
      title: "H9: 17-20km - 小さな壁",
      distance: "17-20km",
      description: "脚が重くなってきた。ペースが落ち始めている。どう対応する？",
      icon: "🧱",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "脚が重くなったら「少しペースを落とす」のが正解です。\n\n無理して維持しようとすると、後半で完全に崩れます。キロ5-10秒落として「粘るモード」に切り替えるだけで、完走率が大きく上がります。\n\nマラソンは「速く走る」ではなく「最後まで走り続ける」競技です。"
      },
      choices: [
        {
          text: "5秒落として維持モード",
          label: "A: 少し落として維持",
          effect: { leg: 5, gut: 0, foc: 5, mor: 5 },
          result: "「無理しない、無理しない」キロ5秒遅くして粘る。完走が見えてきた。",
          resultIcon: "✅",
          tags: ["Agon"]
        },
        {
          text: "気合でペース維持",
          label: "B: 気合で維持",
          effect: { leg: -10, gut: 0, foc: 0, mor: 0 },
          result: "「負けない！」...脚にダメージが蓄積している。",
          resultIcon: "💪",
          tags: ["Agon"],
          special: "後半リスク"
        },
        {
          text: "ラスト勝負に温存",
          label: "C: ラスト勝負",
          effect: { leg: 0, gut: 0, foc: 0, mor: -5 },
          result: "「ラスト1kmで上げよう」ペースを落とす。でも、上げられるかな？",
          resultIcon: "🎲",
          tags: ["Agon"]
        }
      ]
    },
    {
      id: "h10",
      title: "H10: ゴール後 - 回復クエスト",
      distance: "ゴール後",
      description: "完走おめでとう！でも、ここからのケアが次に繋がる。",
      icon: "🏅",
      educationalContent: {
        title: "📚 マラソンの常識",
        content: "ゴール後の回復ケアが、次のマラソンを決めます。\n\nゴール直後に水分・塩分・糖質を補給することで、翌日以降の筋肉痛や疲労が大幅に軽減されます。\n\nバナナ、スポーツドリンク、塩分タブレットなど、給水所で提供されているものを積極的に摂りましょう。これが「次も走りたい」につながります。"
      },
      choices: [
        {
          text: "水＋塩＋軽食をすぐ摂る",
          label: "A: 完璧な回復",
          effect: { leg: 10, gut: 10, foc: 10, mor: 10 },
          result: "給水所で水を飲み、塩分タブレットとバナナを補給。翌日の筋肉痛が軽減される。",
          resultIcon: "✨",
          tags: ["Mimicry"],
          unlockSkill: "recovery_skill"
        },
        {
          text: "何もせず帰宅",
          label: "B: 放置",
          effect: { leg: -15, gut: -10, foc: 0, mor: 0 },
          result: "「家で休もう」...翌日、激しい筋肉痛と疲労に襲われる。",
          resultIcon: "😵",
          tags: ["Mimicry"],
          special: "翌日ダメージ大"
        },
        {
          text: "すぐ反省会（机上演習）",
          label: "C: 即反省会",
          effect: { leg: 0, gut: 0, foc: 5, mor: 0 },
          result: "「次はもっと...」頭で振り返るが、体は回復していない。バランスが大事だ。",
          resultIcon: "📝",
          tags: ["Mimicry"]
        }
      ]
    }
  ]
};

export default function HalfMarathonQuest() {
  const [leg, setLeg] = useState(gameData.initialStats.leg);
  const [gut, setGut] = useState(gameData.initialStats.gut);
  const [foc, setFoc] = useState(gameData.initialStats.foc);
  const [mor, setMor] = useState(gameData.initialStats.mor);

  const [unlockedSkills, setUnlockedSkills] = useState([]);
  const [completedEvents, setCompletedEvents] = useState([]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [gameState, setGameState] = useState("playing"); // playing, finished

  const currentEvent = gameData.events[currentEventIndex];
  const isLastEvent = currentEventIndex >= gameData.events.length - 1;

  const handleChoice = (choice) => {
    // ステータス更新
    setLeg(prev => Math.max(0, Math.min(100, prev + choice.effect.leg)));
    setGut(prev => Math.max(0, Math.min(100, prev + choice.effect.gut)));
    setFoc(prev => Math.max(0, Math.min(100, prev + choice.effect.foc)));
    setMor(prev => Math.max(0, Math.min(100, prev + choice.effect.mor)));

    // スキル解放
    if (choice.unlockSkill && !unlockedSkills.includes(choice.unlockSkill)) {
      setUnlockedSkills(prev => [...prev, choice.unlockSkill]);
    }

    // 選択結果を表示
    setSelectedChoice(choice);
  };

  const nextEvent = () => {
    setCompletedEvents(prev => [...prev, currentEvent.id]);
    setSelectedChoice(null);

    if (isLastEvent) {
      setGameState("finished");
    } else {
      setCurrentEventIndex(prev => prev + 1);
    }
  };

  const resetGame = () => {
    setLeg(gameData.initialStats.leg);
    setGut(gameData.initialStats.gut);
    setFoc(gameData.initialStats.foc);
    setMor(gameData.initialStats.mor);
    setUnlockedSkills([]);
    setCompletedEvents([]);
    setCurrentEventIndex(0);
    setSelectedChoice(null);
    setGameState("playing");
  };

  const getStatColor = (value) => {
    if (value > 70) return "#4ade80";
    if (value > 40) return "#facc15";
    return "#f87171";
  };

  if (gameState === "finished") {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #0f172a, #1e293b)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
        <div style={{ maxWidth: "500px", width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: "60px", marginBottom: "16px" }}>🏃‍♂️</div>
          <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>ハーフマラソン準備完了！</h1>
          <p style={{ color: "#94a3b8", marginBottom: "24px" }}>これで当日までの準備はバッチリです</p>

          <div style={{ background: "rgba(30,41,55,0.6)", borderRadius: "12px", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>最終ステータス</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              <div>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>LEG（脚）</p>
                <p style={{ fontSize: "24px", fontWeight: "bold", color: getStatColor(leg) }}>{leg}</p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>GUT（胃腸）</p>
                <p style={{ fontSize: "24px", fontWeight: "bold", color: getStatColor(gut) }}>{gut}</p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>FOC（集中）</p>
                <p style={{ fontSize: "24px", fontWeight: "bold", color: getStatColor(foc) }}>{foc}</p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>MOR（余裕）</p>
                <p style={{ fontSize: "24px", fontWeight: "bold", color: getStatColor(mor) }}>{mor}</p>
              </div>
            </div>

            {unlockedSkills.length > 0 && (
              <div style={{ borderTop: "1px solid #334155", paddingTop: "16px" }}>
                <p style={{ fontSize: "14px", color: "#94a3b8", marginBottom: "8px" }}>解放したスキル</p>
                <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                  {unlockedSkills.includes("toilet_skill") && (
                    <span style={{ background: "#065f46", color: "#d1fae5", padding: "6px 12px", borderRadius: "6px", fontSize: "12px" }}>🚻 トイレ術</span>
                  )}
                  {unlockedSkills.includes("pacing_skill") && (
                    <span style={{ background: "#1e40af", color: "#dbeafe", padding: "6px 12px", borderRadius: "6px", fontSize: "12px" }}>⌚ ペース術</span>
                  )}
                  {unlockedSkills.includes("hydration_skill") && (
                    <span style={{ background: "#0369a1", color: "#e0f2fe", padding: "6px 12px", borderRadius: "6px", fontSize: "12px" }}>💧 給水術</span>
                  )}
                  {unlockedSkills.includes("recovery_skill") && (
                    <span style={{ background: "#7c2d12", color: "#fed7aa", padding: "6px 12px", borderRadius: "6px", fontSize: "12px" }}>✨ 回復術</span>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={resetGame}
            style={{ background: "#3b82f6", color: "white", padding: "12px 32px", borderRadius: "9999px", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}
            onMouseOver={e => e.target.style.background = "#2563eb"}
            onMouseOut={e => e.target.style.background = "#3b82f6"}
          >
            🔄 もう一度挑戦
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #0f172a, #1e293b)", color: "white" }}>
      {/* ヘッダー */}
      <div style={{ background: "rgba(15,23,42,0.95)", borderBottom: "1px solid #334155", padding: "16px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "4px" }}>{gameData.meta.title}</h1>
          <p style={{ fontSize: "12px", color: "#94a3b8" }}>{gameData.meta.subtitle}</p>
        </div>
      </div>

      {/* ステータスバー */}
      <div style={{ background: "rgba(30,41,55,0.6)", borderBottom: "1px solid #334155", padding: "16px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>LEG（脚）</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ flex: 1, background: "#1e293b", borderRadius: "4px", height: "8px" }}>
                  <div style={{ background: getStatColor(leg), height: "8px", borderRadius: "4px", width: leg + "%", transition: "all 0.5s" }} />
                </div>
                <span style={{ fontSize: "14px", fontWeight: "bold", color: getStatColor(leg) }}>{leg}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>GUT（胃腸）</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ flex: 1, background: "#1e293b", borderRadius: "4px", height: "8px" }}>
                  <div style={{ background: getStatColor(gut), height: "8px", borderRadius: "4px", width: gut + "%", transition: "all 0.5s" }} />
                </div>
                <span style={{ fontSize: "14px", fontWeight: "bold", color: getStatColor(gut) }}>{gut}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>FOC（集中）</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ flex: 1, background: "#1e293b", borderRadius: "4px", height: "8px" }}>
                  <div style={{ background: getStatColor(foc), height: "8px", borderRadius: "4px", width: foc + "%", transition: "all 0.5s" }} />
                </div>
                <span style={{ fontSize: "14px", fontWeight: "bold", color: getStatColor(foc) }}>{foc}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>MOR（余裕）</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ flex: 1, background: "#1e293b", borderRadius: "4px", height: "8px" }}>
                  <div style={{ background: getStatColor(mor), height: "8px", borderRadius: "4px", width: mor + "%", transition: "all 0.5s" }} />
                </div>
                <span style={{ fontSize: "14px", fontWeight: "bold", color: getStatColor(mor) }}>{mor}</span>
              </div>
            </div>
          </div>

          {unlockedSkills.length > 0 && (
            <div style={{ marginTop: "12px", display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8" }}>スキル:</span>
              {unlockedSkills.includes("toilet_skill") && (
                <span style={{ background: "#065f46", color: "#d1fae5", padding: "4px 8px", borderRadius: "4px", fontSize: "11px" }}>🚻 トイレ術</span>
              )}
              {unlockedSkills.includes("pacing_skill") && (
                <span style={{ background: "#1e40af", color: "#dbeafe", padding: "4px 8px", borderRadius: "4px", fontSize: "11px" }}>⌚ ペース術</span>
              )}
              {unlockedSkills.includes("hydration_skill") && (
                <span style={{ background: "#0369a1", color: "#e0f2fe", padding: "4px 8px", borderRadius: "4px", fontSize: "11px" }}>💧 給水術</span>
              )}
              {unlockedSkills.includes("recovery_skill") && (
                <span style={{ background: "#7c2d12", color: "#fed7aa", padding: "4px 8px", borderRadius: "4px", fontSize: "11px" }}>✨ 回復術</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* メインコンテンツ */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px 16px" }}>
        {/* プログレス */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>イベント {currentEventIndex + 1} / {gameData.events.length}</span>
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>{currentEvent.distance}</span>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "4px", height: "4px" }}>
            <div style={{ background: "#3b82f6", height: "4px", borderRadius: "4px", width: ((currentEventIndex + 1) / gameData.events.length * 100) + "%", transition: "all 0.5s" }} />
          </div>
        </div>

        {/* イベントカード */}
        <div style={{ background: "rgba(30,41,55,0.8)", borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
          <div style={{ fontSize: "48px", textAlign: "center", marginBottom: "16px" }}>{currentEvent.icon}</div>
          <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "8px", textAlign: "center" }}>{currentEvent.title}</h2>
          <p style={{ color: "#cbd5e1", lineHeight: "1.6", textAlign: "center", marginBottom: "24px" }}>{currentEvent.description}</p>

          {selectedChoice ? (
            <div>
              <div style={{ background: "rgba(59,130,246,0.1)", border: "1px solid #3b82f6", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "24px" }}>{selectedChoice.resultIcon}</span>
                  <span style={{ fontSize: "14px", fontWeight: "bold", color: "#60a5fa" }}>あなたの選択: {selectedChoice.label}</span>
                </div>
                <p style={{ color: "#e2e8f0", lineHeight: "1.6", fontSize: "14px" }}>{selectedChoice.result}</p>

                {selectedChoice.special && (
                  <div style={{ marginTop: "12px", padding: "8px 12px", background: "rgba(251,191,36,0.1)", border: "1px solid #fbbf24", borderRadius: "6px" }}>
                    <span style={{ fontSize: "12px", color: "#fbbf24" }}>⚠️ {selectedChoice.special}</span>
                  </div>
                )}

                {selectedChoice.unlockSkill && (
                  <div style={{ marginTop: "12px", padding: "8px 12px", background: "rgba(34,197,94,0.1)", border: "1px solid #22c55e", borderRadius: "6px" }}>
                    <span style={{ fontSize: "12px", color: "#4ade80" }}>
                      🎯 スキル解放: {
                        selectedChoice.unlockSkill === "toilet_skill" ? "🚻 トイレ術" :
                        selectedChoice.unlockSkill === "pacing_skill" ? "⌚ ペース術" :
                        selectedChoice.unlockSkill === "hydration_skill" ? "💧 給水術" :
                        selectedChoice.unlockSkill === "recovery_skill" ? "✨ 回復術" :
                        "新スキル"
                      }
                    </span>
                  </div>
                )}

                <div style={{ marginTop: "12px", display: "flex", gap: "12px", fontSize: "12px" }}>
                  {selectedChoice.effect.leg !== 0 && (
                    <span style={{ color: selectedChoice.effect.leg > 0 ? "#4ade80" : "#f87171" }}>
                      LEG {selectedChoice.effect.leg > 0 ? "+" : ""}{selectedChoice.effect.leg}
                    </span>
                  )}
                  {selectedChoice.effect.gut !== 0 && (
                    <span style={{ color: selectedChoice.effect.gut > 0 ? "#4ade80" : "#f87171" }}>
                      GUT {selectedChoice.effect.gut > 0 ? "+" : ""}{selectedChoice.effect.gut}
                    </span>
                  )}
                  {selectedChoice.effect.foc !== 0 && (
                    <span style={{ color: selectedChoice.effect.foc > 0 ? "#4ade80" : "#f87171" }}>
                      FOC {selectedChoice.effect.foc > 0 ? "+" : ""}{selectedChoice.effect.foc}
                    </span>
                  )}
                  {selectedChoice.effect.mor !== 0 && (
                    <span style={{ color: selectedChoice.effect.mor > 0 ? "#4ade80" : "#f87171" }}>
                      MOR {selectedChoice.effect.mor > 0 ? "+" : ""}{selectedChoice.effect.mor}
                    </span>
                  )}
                </div>
              </div>

              {/* 教育コンテンツ */}
              {currentEvent.educationalContent && (
                <div style={{ background: "rgba(139,92,246,0.1)", border: "1px solid #a78bfa", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "bold", color: "#c4b5fd", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                    {currentEvent.educationalContent.title}
                  </h3>
                  <p style={{ color: "#e9d5ff", lineHeight: "1.8", fontSize: "14px", whiteSpace: "pre-line" }}>
                    {currentEvent.educationalContent.content}
                  </p>
                </div>
              )}

              {/* チェックポイントクリア */}
              <div style={{ background: "linear-gradient(to right, rgba(34,197,94,0.2), rgba(59,130,246,0.2))", border: "1px solid #22c55e", borderRadius: "12px", padding: "16px", marginBottom: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "20px", marginBottom: "4px" }}>✨</div>
                <p style={{ fontSize: "14px", fontWeight: "bold", color: "#4ade80" }}>
                  {currentEvent.title} クリア！
                </p>
              </div>

              <button
                onClick={nextEvent}
                style={{ width: "100%", background: "#3b82f6", color: "white", padding: "14px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}
                onMouseOver={e => e.target.style.background = "#2563eb"}
                onMouseOut={e => e.target.style.background = "#3b82f6"}
              >
                {isLastEvent ? "完走！ → " : "次のイベントへ →"}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {currentEvent.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => handleChoice(choice)}
                  style={{ textAlign: "left", background: "rgba(51,65,85,0.6)", border: "1px solid #475569", borderRadius: "8px", padding: "16px", cursor: "pointer", color: "white", transition: "all 0.2s" }}
                  onMouseOver={e => { e.currentTarget.style.background = "rgba(71,85,105,0.8)"; e.currentTarget.style.borderColor = "#64748b"; }}
                  onMouseOut={e => { e.currentTarget.style.background = "rgba(51,65,85,0.6)"; e.currentTarget.style.borderColor = "#475569"; }}
                >
                  <div style={{ fontWeight: "bold", marginBottom: "4px", color: "#e2e8f0" }}>{choice.label}</div>
                  <div style={{ fontSize: "14px", color: "#cbd5e1" }}>{choice.text}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
