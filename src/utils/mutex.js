class Mutex {
  constructor() {
    this.locked = false;
  }

  acquire() {
    return new Promise(resolve => {
      const tryLock = () => {
        if (!this.locked) {
          this.locked = true;
          resolve();
        } else {
          setTimeout(tryLock, 10);
        }
      };
      tryLock();
    });
  }

  release() {
    this.locked = false;
  }
}

module.exports = new Mutex();
