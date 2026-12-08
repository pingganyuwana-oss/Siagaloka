/* Kelas 6: GRAPH + DIJKSTRA - jalur terpendek */

    class LogisticsGraph {
      constructor() { this.adjList = Object.create(null); }
      addVertex(v) {
        if (typeof v !== 'string' || !v.trim()) throw new TypeError('Nama titik graph wajib diisi.');
        if (!Object.prototype.hasOwnProperty.call(this.adjList, v)) this.adjList[v] = [];
      }
      addEdge(v1, v2, weight) {
        if (!Number.isFinite(weight) || weight < 0) throw new RangeError('Jarak harus berupa angka nol atau lebih.');
        this.addVertex(v1); this.addVertex(v2);
        const connect = (from, to) => {
          const existing = this.adjList[from].find(edge => edge.node === to);
          if (existing) existing.weight = weight;
          else this.adjList[from].push({ node: to, weight });
        };
        connect(v1, v2);
        connect(v2, v1);
      }
      dijkstra(start, end) {
        if (!Object.prototype.hasOwnProperty.call(this.adjList, start)
          || !Object.prototype.hasOwnProperty.call(this.adjList, end)) {
          return { distance: Infinity, path: [] };
        }
        const dist = Object.create(null), prev = Object.create(null);
        const unvisited = new Set(Object.keys(this.adjList));
        for (const v of unvisited) { dist[v] = Infinity; prev[v] = null; }
        dist[start] = 0;
        while (unvisited.size > 0) {
          let curr = null;
          for (const v of unvisited) if (curr === null || dist[v] < dist[curr]) curr = v;
          if (curr === null || curr === end || dist[curr] === Infinity) break;
          unvisited.delete(curr);
          for (const nb of this.adjList[curr]) {
            const alt = dist[curr] + nb.weight;
            if (alt < dist[nb.node]) { dist[nb.node] = alt; prev[nb.node] = curr; }
          }
        }
        if (!Number.isFinite(dist[end])) return { distance: Infinity, path: [] };
        const path = []; let u = end;
        while (u !== null) { path.unshift(u); u = prev[u]; }
        return { distance: dist[end], path };
      }
    }
