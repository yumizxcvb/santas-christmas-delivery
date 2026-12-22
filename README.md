# 🎄 Santa's Christmas Delivery（聖誕節英文闖關遊戲）

一款專為國小學生設計的可愛 Q 版卡通聖誕節英文互動遊戲！聖誕老人要在平安夜把禮物送到 30 戶人家，玩家回答英文題目就能幫他送禮物進煙囪、點亮整個聖誕村莊！

---

## ✨ 遊戲特色

- **可愛馬卡龍聖誕畫風**：雪景、星星、聖誕樹、薑餅屋、煙囪冒煙、會發亮的窗戶，支援電腦／平板／手機。
- **完整 50 題題庫，每場隨機抽 30 題（絕不重複）**：
  - 🖼️ **Picture Questions（圖片猜單字／黑色剪影）**：20 題 → 每場隨機抽 12 題
  - ✏️ **Spelling Questions（英文拼字）**：10 題 → 每場隨機抽 6 題
  - 💡 **Word Meaning（單字意思）**：10 題 → 每場隨機抽 6 題
  - 🔤 **English to Chinese（英翻中）**：10 題 → 每場隨機抽 6 題
- **生動答題動畫與 Web Audio 音效**（免外部音檔、不依賴 localhost）：
  - 答對：聖誕老人飛過煙囪投下禮物、窗戶點燈、`Correct! / Great Job!` + 歡樂鈴聲
  - 答錯：屋頂滑倒滾雪堆／禮物彈飛雪人偷笑、`Oh No! / Try Again!` + 搞笑下滑彈跳音效，並顯示正確答案
- **貼心遊戲功能**：進度條 (`12/30`)、答對／答錯統計、自動下一題開關（也可手動選屋）、音效開關、重新開始、過關星星評價、四大題型統計與錯題小複習！
- **零外部相依資源**：所有剪影、聖誕屋插圖、音效均內建於專案中，任何網路與裝置皆可秒開！

---

## 📁 專案結構

```text
santas-christmas-delivery/
├── index.html                  # 主網頁入口
├── vercel.json                 # Vercel 正式部署設定
├── package.json                # 專案資訊
├── .gitignore                  # Git 忽略檔設定
├── README.md                   # 本說明與部署更新教學
└── src/
    ├── data/
    │   └── questions.js        # ⭐ 50 題獨立題庫（老師／家長可直接修改！）
    ├── assets/
    │   ├── silhouettes.js      # 20 個黑色剪影 SVG 圖形
    │   └── illustrations.js    # 聖誕老人、30 戶房子、成功／失敗動畫 SVG
    ├── audio/
    │   └── sound.js            # Web Audio API 音效合成器
    ├── game/
    │   └── engine.js           # 隨機抽題、計分與狀態管理引擎
    ├── styles/
    │   ├── theme.css           # 馬卡龍色彩與字型主題
    │   ├── layout.css          # 響應式版面配置
    │   └── animations.css      # 下雪、點燈、滑倒、彩帶等動畫
    └── app.js                  # 畫面與互動控制器
```

---

## ✏️ 如何修改題庫？

只要打開 [`src/data/questions.js`](./src/data/questions.js)，就能直接新增、修改或調整題目！每題格式如下：

```js
{
  id: 'pic-01',                     // 唯一編號（請勿重複）
  type: 'picture',                  // picture / spelling / meaning / en_to_zh
  imageKey: 'santa',                // 剪影圖名稱（見 silhouettes.js）
  prompt: 'What is it?',            // 英文題目
  promptZh: '猜猜看！這個剪影是誰呢？', // 中文小提示
  options: ['Santa Claus', 'snowman', 'reindeer', 'elf'],
  answer: 'Santa Claus',            // 正確答案（必須與 options 其中一項完全相同）
  zh: '聖誕老人'
}
```

---

## 🚀 上傳 GitHub 並用 Vercel 部署成「固定公開網址」教學

本專案不需要安裝複雜工具，也不需要 `localhost`，可直接上傳到 GitHub 並用 Vercel 免費部署：

### 步驟 1：建立 GitHub 儲存庫並上傳程式碼
1. 登入 [GitHub](https://github.com/) → 點右上角 `+` → **New repository**。
2. 名稱填入例如 `santas-christmas-delivery`，選擇 **Public**，點 **Create repository**。
3. 點 **uploading an existing file**，將整個專案資料夾內的檔案（包含 `index.html`、`vercel.json`、`src/` 資料夾等）拖曳上傳。
4. 在下方點 **Commit changes** 儲存。

### 步驟 2：連接 Vercel 取得固定公開網址
1. 前往 [Vercel](https://vercel.com/) 並用你的 **GitHub 帳號登入**。
2. 點 **Add New... → Project**。
3. 選擇剛剛建立的 `santas-christmas-delivery` Repository → 點 **Import**。
4. **Framework Preset** 保持 **Other**，**Output Directory** 已由 `vercel.json` 設為 `.`，直接點 **Deploy**。
5. 等約 15 秒完成後，Vercel 會給你一個**固定不變的公開網址**，例如：
   `https://santas-christmas-delivery.vercel.app`
   （任何電腦、平板、手機與不同網路都能直接打開！）

### 步驟 3：未來如何更新（固定網址不會變！）
- 方法 A（最簡單，免安裝程式）：
  1. 打開 GitHub 上的該專案。
  2. 點進要修改的檔案（例如 `src/data/questions.js`）。
  3. 點右上角鉛筆圖示 ✏️ 編輯並按 **Commit changes**。
  4. **Vercel 會自動偵測更新並重新部署，網址完全不變！**
- 方法 B（使用 Git 指令）：
  ```bash
  git add .
  git commit -m "更新題庫與樣式"
  git push
  ```
  推送到 `main` 分支後，Vercel 一樣會在幾秒內自動更新同一個公開網址！

---

## 🧪 本地測試方式

- 直接**連點兩下 `index.html`** 即可在 Chrome / Edge / Safari 中完整遊玩！
- 若使用 VS Code，也可裝 **Live Server** 擴充功能即時預覽。
- 遊戲支援鍵盤快捷鍵：答題時可按 `1~4` 或 `A~D` 選擇選項，動畫畫面按 `Enter` 或空白鍵可跳往下一戶。
