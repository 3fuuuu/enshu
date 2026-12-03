const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");
const port = 3000;

app.use(express.urlencoded({ extended: true }));

// お絵描き状況 格納ファイル
const dataDir = path.join(__dirname, "data", "draw");
const dataFile = path.join(dataDir, "cells.txt");
fs.mkdirSync(dataDir, { recursive: true });

// ドキュメントルート指定
app.use(express.static(path.join(__dirname, "htdocs")));

const server = app.listen(port, function () {
  console.log(`Start http Server: http://localhost:${port}`);
});

app.post("/drawSend", function (req, res) {
  console.log(req.body.title);
  console.log(req.body.cell);
  const saveline = req.body.title + "," + req.body.cell + "\n";
  fs.appendFileSync(dataFile, saveline, "utf8");

  fs.readFile(dataFile, "utf-8", function (err, data) {
    if (err) {
      res.status(500).send("読み込みエラー");
      return;
    }
    console.log(data);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(data);
  });
});
