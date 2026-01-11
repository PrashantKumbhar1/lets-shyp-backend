const store = require("../data/store");
const mutex = require("../utils/mutex");
const { manhattanDistance } = require("../utils/distance.util");

module.exports.assignCourier = async (order) => {
  await mutex.acquire();

  try {
    const available = store.couriers.filter(c => c.available);
    if (available.length === 0) {
      return { assigned: false, reason: "No couriers available" };
    }

    available.sort(
      (a, b) =>
        manhattanDistance(a.location, order.pickup) -
        manhattanDistance(b.location, order.pickup)
    );

    const courier = available[0];
    courier.available = false;

    order.courierId = courier.id;
    order.state = "ASSIGNED";

    return { assigned: true, courier };
  } finally {
    mutex.release();
  }
};
