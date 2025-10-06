import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DisjointSetService {
  private parent: Map<number, number> = new Map();
  private rank: Map<number, number> = new Map();

  // Initialize a node as its own parent
  makeSet(node: number): void {
    this.parent.set(node, node);
    this.rank.set(node, 0);
  }

  // Find the root of the set containing node (with path compression)
  find(node: number): number {
    if (!this.parent.has(node)) {
      this.makeSet(node);
    }
    if (this.parent.get(node) !== node) {
      this.parent.set(node, this.find(this.parent.get(node)!));
    }
    return this.parent.get(node)!;
  }

  // Union two sets by rank
  union(node1: number, node2: number): void {
    const root1 = this.find(node1);
    const root2 = this.find(node2);

    if (root1 !== root2) {
      const rank1 = this.rank.get(root1)!;
      const rank2 = this.rank.get(root2)!;

      if (rank1 < rank2) {
        this.parent.set(root1, root2);
      } else if (rank1 > rank2) {
        this.parent.set(root2, root1);
      } else {
        this.parent.set(root2, root1);
        this.rank.set(root1, rank1 + 1);
      }
    }
  }

  // Get all sets (groups of connected nodes)
  getSets(): Map<number, number[]> {
    const sets: Map<number, number[]> = new Map();
    for (const node of this.parent.keys()) {
      const root = this.find(node);
      if (!sets.has(root)) {
        sets.set(root, []);
      }
      sets.get(root)!.push(node);
    }
    return sets;
  }
}