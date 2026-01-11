const store = require("../data/store");

module.exports.moveCourier = (orderId) => {
  const order = store.orders.find(o => o.id === orderId);
  if (!order || !order.courierId) {
    throw new Error("Invalid order");
  }

  const courier = store.couriers.find(c => c.id === order.courierId);

  const target =
    order.state === "ASSIGNED" ? order.pickup : order.drop;

  if (courier.location.x < target.x) courier.location.x++;
  else if (courier.location.x > target.x) courier.location.x--;

  if (courier.location.y < target.y) courier.location.y++;
  else if (courier.location.y > target.y) courier.location.y--;

  return courier.location;
};
