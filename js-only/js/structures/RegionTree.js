/* Kelas 4 & 5: TREE + REKURSIF - hierarki wilayah */

    class RegionTreeNode {
      constructor(name, level, keyword) { this.name = name; this.level = level; this.keyword = keyword; this.children = []; }
      addChild(child) { this.children.push(child); return child; }
    }
    function countIncidentsRecursive(node, countedIncidents = new Set()) {
      const keyword = node.keyword.toLowerCase();
      state.incidents
        .filter(incident => incident.city.toLowerCase().includes(keyword))
        .forEach(incident => countedIncidents.add(incident));
      node.children.forEach(child => countIncidentsRecursive(child, countedIncidents));
      return countedIncidents.size;
    }
