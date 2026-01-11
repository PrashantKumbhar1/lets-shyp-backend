const store = require("../data/store");
const Order = require("../models/order.model");
const { assignCourier } = require("./assignment.service");

module.exports.createOrder = async (data) => {
  const order = new Order(data);
  store.orders.push(order);

  const assignment = await assignCourier(order);
  return { order, assignment };
};

module.exports.updateOrderState = (id, newState) => {
  const order = store.orders.find(o => o.id === id);
  if (!order) throw new Error("Order not found");

  const validFlow = {
    CREATED: ["ASSIGNED", "CANCELLED"],
    ASSIGNED: ["PICKED_UP", "CANCELLED"],
    PICKED_UP: ["IN_TRANSIT"],
    IN_TRANSIT: ["DELIVERED"]
  };

  if (!validFlow[order.state]?.includes(newState)) {
    throw new Error("Invalid state transition");
  }

  order.state = newState;

  // 🔥 AUTO RELEASE COURIER
  if (newState === "DELIVERED") {
    const courier = store.couriers.find(c => c.id === order.courierId);
    if (courier) courier.available = true;
  }

  return order;
};

