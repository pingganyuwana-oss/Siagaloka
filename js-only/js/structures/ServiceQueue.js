/* Kelas 2: QUEUE - antrean layanan bantuan */

    class ServiceQueue {
      constructor() { this.items = []; this.counter = 101; }
      enqueue(title) { this.items.push({ id: 'TKT-' + (this.counter++), title, time: getFormattedNow() }); }
      dequeue() { return this.items.shift() || null; }
      size() { return this.items.length; }
    }
