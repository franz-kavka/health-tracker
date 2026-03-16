const LOSS_AVERSION = [
  "{streak}日間、一度も途切れていない。この記録を今日も守ろう。",
  "{streak}日の連続記録。明日の自分に渡せるか？",
  "ここまで{streak}日。途切れたら、またゼロからだ。",
];

const IDENTITY = [
  "{streak}日間運動を続けた人間。それがあなただ。",
  "体を動かす人間として{streak}日目。もうそれが普通になっている。",
  "毎日やる人間だ。今日もそれを証明しよう。",
];

const REWARD = [
  "今日も1票。「運動する自分」に投票しよう。",
  "小さな一歩でも、前に進んでいる。",
  "昨日の自分より、ほんの少しだけ強い。",
  "完璧じゃなくていい。続けることが全てだ。",
  "やった。それだけで十分だ。",
];

const MILESTONES: Record<number, string> = {
  1: "最初の一歩。これが全ての始まりだ。",
  7: "1週間達成。習慣の種が芽を出し始めている。",
  14: "2週間。脳が「これは日常だ」と認識し始めた。",
  21: "3週間。もう意志力なしでも体が動き始める頃だ。",
  30: "1ヶ月達成。30日前の自分に見せてやりたい記録だ。",
  66: "66日。研究によれば、習慣形成の平均日数に到達。もう習慣だ。",
  100: "100日。3桁の領域へ。これはもう才能じゃない、積み重ねだ。",
  365: "1年。365日。言葉はいらない。",
};

export function getNudgeMessage(streak: number): string {
  // Milestone takes priority
  if (MILESTONES[streak]) {
    return MILESTONES[streak];
  }

  // Select category based on streak and randomness
  const categories = [];
  if (streak >= 3) categories.push(LOSS_AVERSION);
  if (streak >= 7) categories.push(IDENTITY);
  categories.push(REWARD);

  const category = categories[Math.floor(Math.random() * categories.length)];
  const template = category[Math.floor(Math.random() * category.length)];

  return template.replace(/{streak}/g, String(streak));
}

export function getCheckinMessage(
  streak: number,
  minimumOnly: boolean
): string {
  if (minimumOnly) {
    return "最低ラインでも記録は途切れない。それが大事だ。";
  }

  if (MILESTONES[streak]) {
    return MILESTONES[streak];
  }

  const messages = [
    "記録更新。明日もこの調子で。",
    `${streak}日連続。また1票積み重ねた。`,
    "完了。今日も「運動する人間」だった。",
    "やった。それだけで価値がある。",
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}
