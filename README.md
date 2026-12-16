# Roy 適應模式：互動讀圖

將使用者提供的 Roy 與 Andrews（1999）圓形圖及課堂講稿製作成繁體中文互動網頁，作為第 22 頁之後的補充教材。

## 功能

- 原圖上的可點選標記與八段導讀，支援鍵盤左右鍵。
- 造口情境的四個適應模式切換，以及對應圖上位置提示。
- 流程圖與圓形圖的概念對照，以及兩題讀圖自我檢核。
- 完整原文講稿、複製與 Markdown 下載、字級調整、可暫停的三分鐘計時器。
- 手機、平板、桌面版面；原圖檢視及瀏覽器全螢幕。

## 開啟

網站是純靜態 HTML、CSS、JavaScript，沒有外部程式依賴、追蹤器或登入需求。可直接開啟 `index.html`，或於資料夾執行：

```powershell
python -m http.server 8765
```

然後開啟 `http://localhost:8765`。剪貼簿功能需 HTTPS 或 localhost；其他環境會改為選取文字，供手動複製。

## GitHub Pages

網站根目錄即發布內容。於 Settings → Pages 選擇從 `main` 分支的 `/ (root)` 發布。`.nojekyll` 用於直接提供靜態資源。

## 內容與圖源

完整講稿保留使用者原文，另存於 [lecture.md](lecture.md)。互動解說另行標示「圖面觀察」「模型概念補充」「教學解讀」。

特別保留並說明兩項解讀界線：虛實線未在本圖附有意義圖例；兩個行為箭頭都只標示 BEHAVIOR，未直接對應適應性或無效反應。群體適用性依模型概念說明，不能只從 HUMAN SYSTEMS 的複數推導。本頁對照流程是依講稿製作的概念示意，未聲稱重製第 22 頁原圖。

圖像 `assets/roy-model.png` 為使用者提供的教學版本，完整原檔直接複製，未重繪或修改。來源模型：Roy, C., & Andrews, H. A. (1999). *The Roy Adaptation Model* (2nd ed.). Stamford, CT: Appleton & Lange.

圖像的原有權利歸原權利人所有；本儲存庫未為圖像另行授予授權。
