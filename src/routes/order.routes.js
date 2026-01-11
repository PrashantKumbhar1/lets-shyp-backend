const express = require("express");
const router = express.Router();
const controller = require("../controllers/order.controller");

router.get("/", controller.getAllOrders);
router.post("/", controller.createOrder);
router.patch("/:id/state", controller.updateOrderState);

module.exports = router;
