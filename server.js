const express = require("express");
const cors = require("cors");
const ConnectDb = require("./db");
const app = express();
const controller = require("./Controller");
app.use(express.json());

app.use(cors());

const Questions = {
  Google: [
    {
      ContestId: "cmc8q1hz3000df3e08m79kf3f",
      ProblemId: "cmc8pqvqv0000f3j0dtzp1a97	",
      Title: "The Contamination Spread -1",
    },
  ],
  Microsoft: [
    {
      ContestId: "cmc8q1hz3000df3e08m79kf3f",
      ProblemId: "cmc8pqvqv0000f3j0dtzp1a97	",
      Title: "The Contamination Spread -1",
    },
  ],
};

app.get("/Practice/Coding/:id", async (req, res) => {
  const result = await Questions[req.params.id];
  res.json({
    ok: true,
    result: result,
  });
});

app.post("/api/register", async (req, res) => {
  //route for registering user
  const result = await controller.register(req.body);
  if (!result.ok) {
    res.status(400).json({
      ok: false,
      msg: result.error,
    });
  } else
    res.status(200).json({
      ok: true,
    });
});

app.post("/api/login", async (req, res) => {
  //login route
  const result = await controller.login(req.body);
  if (!result.ok) {
    res.status(400).json({
      ok: false,
      msg: result.error,
    });
  } else
    res.status(200).json({
      ok: true,
      token: result.token,
    });
});

app.listen(5000, async () => {
  await ConnectDb();
  console.log("server started on 3000");
});
