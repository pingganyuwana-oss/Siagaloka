/* Kelas 3: DOUBLY LINKED LIST - daftar posko */

    class PoskoNode {
      constructor(id, name, city, capacity) { this.id = id; this.name = name; this.city = city; this.capacity = capacity; this.prev = null; this.next = null; }
    }
    class PoskoDoublyLinkedList {
      constructor() { this.head = null; this.tail = null; }
      insertTail(id, name, city, capacity) {
        const node = new PoskoNode(id, name, city, capacity);
        if (!this.head) this.head = this.tail = node;
        else { node.prev = this.tail; this.tail.next = node; this.tail = node; }
        return node;
      }
      deleteById(id) {
        let curr = this.head;
        while (curr) {
          if (curr.id === id) {
            if (curr.prev) curr.prev.next = curr.next; else this.head = curr.next;
            if (curr.next) curr.next.prev = curr.prev; else this.tail = curr.prev;
            return true;
          }
          curr = curr.next;
        }
        return false;
      }
      search(keyword) {
        const res = []; const q = keyword.toLowerCase(); let curr = this.head;
        while (curr) {
          if (curr.name.toLowerCase().includes(q) || curr.city.toLowerCase().includes(q)) res.push(curr);
          curr = curr.next;
        }
        return res;
      }
      toArray() { const arr = []; let curr = this.head; while (curr) { arr.push(curr); curr = curr.next; } return arr; }
    }
