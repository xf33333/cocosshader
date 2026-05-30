import { _decorator, Component, Graphics, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Test2')
export class Test2 extends Component {
    private grap:Graphics;
    start() {
        this.grap = this.node.getComponent(Graphics);
        this.grap.moveTo(0, 0);
        this.grap.lineTo(100, 100);
        this.grap.lineTo(0, 100);
        this.grap.lineTo(0, 0);
        //this.grap.fill();
        this.grap.stroke();
    }

    update(deltaTime: number) {
  
    }
}

