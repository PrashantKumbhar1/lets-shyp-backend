const express = require("express");
const router = express.Router();
const store = require("../data/store");
const controller = require("../controllers/courier.controller");

router.post("/move/:orderId", controller.moveCourier);

router.get("/", (req, res) => {
  res.json(store.couriers);
});

module.exports = router;
