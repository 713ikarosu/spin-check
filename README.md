# SPIN セルフチェック

SPIN（Social Phobia Inventory）に基づく、社会不安障害の自己評価Webアプリです。
ブラウザで17項目の質問に回答すると、スコアと重症度の目安がその場で表示されます。

## 特徴

- 静的ファイルのみで動作（ビルド不要 / 依存ライブラリなし）
- スマホ・PC両対応のレスポンシブUI
- 回答状況のプログレスバー表示
- 全項目回答時のみスコア計算・結果表示
- スコアに応じた重症度区分の可視化
- StatiCrypt によるパスワード保護でデプロイ

## ファイル構成

```
spin-check/
├── src/                # 開発用ソース（プレーンテキスト）
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── docs/               # 配信用（暗号化済み・GitHub Pagesがここを公開）
│   └── index.html
├── build.js            # CSS/JS を index.html にインライン化
├── build.sh            # インライン化 → StatiCrypt で暗号化
└── .staticrypt.json    # StatiCrypt の salt（パスワードではない）
```

## ローカル開発

`src/` を任意のHTTPサーバで開きます。

```sh
cd src && python3 -m http.server 8080
# → ブラウザで http://localhost:8080
```

ファイルを直接ブラウザで開いても動作します（外部リソース・通信なし）。

## ビルド（暗号化済みデプロイ用）

```sh
./build.sh "<パスワード>"
# または
STATICRYPT_PASSWORD="<パスワード>" ./build.sh
```

`docs/index.html` に CSS/JS をインライン化＆AES暗号化済みの単一ファイルが出力されます。
パスワードはコミットせず、`docs/index.html` のみコミットしてください。

## デプロイ（GitHub Pages）

1. リポジトリの **Settings → Pages** を開く
2. **Source** を `Deploy from a branch`
3. **Branch** を `main` / `/docs` に設定して **Save**
4. `https://<user>.github.io/spin-check/` で公開（パスワード入力画面が表示）

## スコアの目安

| スコア  | 判定                   |
| ------- | ---------------------- |
| 0〜20   | 社会不安は目立たない   |
| 21〜30  | 軽度の社会不安         |
| 31〜40  | 中等度の社会不安       |
| 41〜50  | 重度の社会不安         |
| 51〜68  | 非常に重度の社会不安   |

一般に 19 点以上で社会不安障害の可能性が示唆されるとされています。

## 注意

このアプリは自己理解のためのツールであり、医学的診断に代わるものではありません。
日常生活に支障を感じる場合は、医療機関にご相談ください。

また、SPIN 原典および日本語訳には著作権があり、Web 上での公衆送信は権利者の許諾がない限り
グレー〜侵害になり得ます。パスワード保護は **限定共有のための実務的なリスク低減策**で
あって、法的問題を解消するものではありません。広範に公開する場合は、ライセンス取得または
オープンライセンスの代替尺度への差し替えを検討してください。

## 出典

Connor KM, Davidson JR, Churchill LE, Sherwood A, Foa E, Weisler RH.
*Psychometric properties of the Social Phobia Inventory (SPIN). New self-rating scale.*
Br J Psychiatry. 2000;176:379-86.
