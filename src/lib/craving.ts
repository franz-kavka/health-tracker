const INTERCEPT_MESSAGES = [
  "セブンまで5秒。でもこの画面を見ている間、まだ行ってない。",
  "コルチゾールが脳を騙している。本当に腹が減ってるんじゃない。ストレスだ。",
  "この衝動は15分で消える。あと{remaining}。",
  "冷蔵庫に炭酸水はあるか？あるなら1杯飲め。話はそれからだ。",
  "ダンベルを5回持ち上げろ。今すぐ。話はそれからだ。",
  "5秒でセブンに行ける。でも5秒でダンベルも持てる。どっちを選ぶ？",
  "{streak}日の記録がある。セブンのおにぎりはそれに見合うか？",
  "リモートワークの罠だ。オフィスなら今この衝動は起きてない。",
  "これはお前じゃない。コルチゾールだ。",
  "あと{remaining}。この画面を閉じるな。",
];

const SURVIVED_MESSAGES = [
  "勝った。今日、衝動に勝った。これは意志力じゃない。仕組みの勝利だ。",
  "5分前のお前は負けそうだった。今のお前は勝っている。",
  "衝動をやり過ごした。脳がこれを学習している。次はもっと楽になる。",
  "セブンは逃げない。でも今日は行かなかった。それだけで価値がある。",
  "{total}回目の衝動サーフィン成功。お前は{rate}%の確率で衝動に勝つ人間だ。",
];

const GAVE_IN_MESSAGES = [
  "記録した。責めない。次の衝動で、またこのボタンを押してくれ。",
  "今日は負けた。でもこのボタンを押した時点で、戦おうとした。それは事実だ。",
  "100%勝つ必要はない。勝率を上げるゲームだ。",
];

const ALTERNATIVES = [
  "ダンベルを5回持ち上げろ。今すぐ。",
  "炭酸水を1杯飲め。グラスに氷を入れろ。",
  "窓を開けて、外の空気を10秒吸え。",
  "立ち上がって、その場で10秒足踏みしろ。",
  "両手を頭の上に伸ばして、5秒ストレッチしろ。",
];

export function getInterceptMessage(
  streak: number,
  remainingSeconds: number
): string {
  const remaining = formatTime(remainingSeconds);
  const msg =
    INTERCEPT_MESSAGES[
      Math.floor(Math.random() * INTERCEPT_MESSAGES.length)
    ];
  return msg
    .replace(/{streak}/g, String(streak))
    .replace(/{remaining}/g, remaining);
}

export function getSurvivedMessage(
  totalCravings: number,
  survivedCount: number
): string {
  const rate = totalCravings > 0
    ? Math.round((survivedCount / totalCravings) * 100)
    : 100;
  const msg =
    SURVIVED_MESSAGES[
      Math.floor(Math.random() * SURVIVED_MESSAGES.length)
    ];
  return msg
    .replace(/{total}/g, String(survivedCount))
    .replace(/{rate}/g, String(rate));
}

export function getGaveInMessage(): string {
  return GAVE_IN_MESSAGES[
    Math.floor(Math.random() * GAVE_IN_MESSAGES.length)
  ];
}

export function getAlternative(): string {
  return ALTERNATIVES[Math.floor(Math.random() * ALTERNATIVES.length)];
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
