// Express.js モジュールの読み込み
const express = require("express");
const app = express();
const path = require("path");
const webport = 3000; // ポート番号 3000

// ドキュメントルート指定（公開 Web ページ設置フォルダの指定）
app.use(express.static(path.join(__dirname, "htdocs")));

// リクエスト監視
const webserver = app.listen(webport, function () {
  console.log(`Start http Server: http://localhost:${webport}`);
});

// WebScoketサーバー セットアップ
const WebSocket = require("ws");
const server = WebSocket.Server;
const wss = new server({ port: 3001 }); // ポート番号 3001

// クライアントの接続を待ち、接続後 { } の処理を行う
wss.on("connection", function (ws) {
  // クライアントから受信したときの処理
  ws.on("message", function (message) {
    // 変数 message はクライアントからの送信内容
    console.log("Recived: " + message);

    // クライアントが処理を受け付けるかどうかを確認
    if (ws.readyState == WebSocket.OPEN) {
      // クライアントに message と 日付・時刻をつけて送信
      ws.send(message + " : " + new Date());
    }
  });

  // 接続していたクライアントが切断されたときの処理
  ws.on("close", function () {
    console.log("I lost a client.");
  });
});
