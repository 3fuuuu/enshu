// hitoriX 用サーバー (node.js + Exrpress.js)

// Express.js モジュールの読み込み
const express = require("express");
const app = express();

const path = require("path");
const fs = require("fs");

const port = 3000; // ポート番号 3000

// メッセージ格納ファイル
const dataFile = path.join(__dirname, "data", "hitoriX", "message.txt");
// メッセージ表示HTMLの表示
const board_html = path.join(__dirname, "data", "hitoriX", "hitoriX.html");
// ポストした結果のメッセージ表示HTMLの表示
const postMessage_html = path.join(
  __dirname,
  "data",
  "hitoriX",
  "postMessage.html",
);

// ドキュメントルート指定
//    （公開 Web ページ設置フォルダの指定）
app.use(express.static(path.join(__dirname, "htdocs")));

// リクエスト監視
const server = app.listen(port, function () {
  console.log(`Start http Server: http://localhost:${port}`);
});

// POST を受けるために必要なコード
app.use(express.urlencoded({ extended: true }));

app.get("/hitoriX/", function (req, res) {
  fs.readFile(board_html, "utf8", function (error, source) {
    let messages = [];
    let items = [];

    if (fs.existsSync(dataFile)) {
      let msg = fs.readFileSync(dataFile, "utf8");
      console.log(msg);
      msgs = msg.split("\n").filter((line) => line.trim() !== "");
      items = msgs.map((msg) => `<li>${msg}</li>`).join("\n");
    }

    let html = source;

    html = html.replace("__messages__", items);

    res.writeHead(200, { "Content-Type": "text/html" });
    res.write(html);
    res.end();
  });
});
app.post("/hitoriX/Send", function (req, res) {
  let message = req.body.message;
  message = message.trim();

  if (message.length == 0) {
    return res.redirect("/");
  }

  fs.appendFileSync(dataFile, message + "\n", "utf8");

  fs.readFile(postMessage_html, "utf8", function (error, source) {
    let html = source;
    html = html.replace("__postMessage__", message);

    res.writeHead(200, { "Content-Type": "text/html" });
    res.write(html);
    res.end();
  });
});
