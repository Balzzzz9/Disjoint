import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { DisjointSetService } from '../disjoint-set.service';
import { Network, DataSet } from 'vis-network/standalone';

@Component({
  selector: 'app-network-visualization',
  standalone: true,
  template: `
    <div #networkContainer style="height: 600px; width: 100%; border: 1px solid #ccc;"></div>
    <div>
      <button (click)="addNode()">Add Node</button>
      <button (click)="connectNodes()">Connect Random Nodes</button>
      <button (click)="reset()">Reset</button>
    </div>
  `,
  styles: []
})
export class NetworkVisualizationComponent implements OnInit {
  @ViewChild('networkContainer', { static: true }) networkContainer!: ElementRef;
  private network!: Network;
  private nodes = new DataSet<any>([]);
  private edges = new DataSet<any>([]);
  private nodeCounter = 0;

  constructor(private disjointSetService: DisjointSetService) {}

  ngOnInit(): void {
    this.initializeNetwork();
    this.addNode();
    this.addNode();
    this.addNode();
  }

  initializeNetwork(): void {
    const data = { nodes: this.nodes, edges: this.edges };
    const options = {
      nodes: { shape: 'dot', size: 20, font: { size: 14 } },
      edges: { width: 2 },
      physics: { enabled: true }
    };
    this.network = new Network(this.networkContainer.nativeElement, data, options);
  }

  addNode(): void {
    const id = this.nodeCounter++;
    this.nodes.add({ id, label: `Node ${id}` });
    this.disjointSetService.makeSet(id);
    this.updateVisualization();
  }

  connectNodes(): void {
    const nodeIds = this.nodes.getIds();
    if (nodeIds.length < 2) return;

    // Randomly select two nodes to connect
    const node1 = nodeIds[Math.floor(Math.random() * nodeIds.length)];
    let node2 = nodeIds[Math.floor(Math.random() * nodeIds.length)];
    while (node2 === node1) {
      node2 = nodeIds[Math.floor(Math.random() * nodeIds.length)];
    }

    this.edges.add({ from: node1, to: node2 });
    this.disjointSetService.union(Number(node1), Number(node2));
    this.updateVisualization();
  }

  reset(): void {
    this.nodes.clear();
    this.edges.clear();
    this.nodeCounter = 0;
    this.addNode();
    this.addNode();
    this.addNode();
  }

  updateVisualization(): void {
    const sets = this.disjointSetService.getSets();
    const colors = ['#FF6347', '#4682B4', '#32CD32', '#FFD700', '#6A5ACD'];

    this.nodes.forEach((node: any) => {
      const root = this.disjointSetService.find(node.id);
      const setIndex = Array.from(sets.keys()).indexOf(root);
      this.nodes.update({
        id: node.id,
        color: { background: colors[setIndex % colors.length], border: '#000' }
      });
    });
  }
}