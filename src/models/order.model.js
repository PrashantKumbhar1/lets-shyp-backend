const { v4: uuid } = require("uuid");

class Order {
  constructor(data) {
    this.id = uuid();
    this.pickup = data.pickup;
    this.drop = data.drop;
    this.type = data.type;
    this.state = "CREATED";
    this.courierId = null;
  }
}

module.exports = Order;
