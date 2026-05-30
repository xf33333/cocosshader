import { _decorator, Component, EventTouch, Material, Node, Sprite, UITransform, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('Water_spread')
export default class Water_spread extends Component {
  @property(Node)
  bg: Node | null = null;

  private material: Material | null = null;
  private waveOffset = 0.0;
  private readonly touchPos = new Vec3();

  onLoad() {
    if (!this.bg) {
      return;
    }

    const sprite = this.bg.getComponent(Sprite);
    this.material = sprite.customMaterial;
    this.bg.on(Node.EventType.TOUCH_END, this.touchStartEvent, this);
  }

  onDestroy() {
    if (this.bg) {
      this.bg.off(Node.EventType.TOUCH_END, this.touchStartEvent, this);
    }
  }

  private touchStartEvent(evt: EventTouch) {
    if (!this.bg || !this.material) {
      return;
    }

    // const uiTransform = this.bg.getComponent(UITransform);
    // if (!uiTransform) {
    //   return;
    // }

    // const uiPos = evt.getUILocation();
    // this.touchPos.set(uiPos.x, uiPos.y, 0.0);

    // const localPos = uiTransform.convertToNodeSpaceAR(this.touchPos);
    // const width = uiTransform.width;
    // const height = uiTransform.height;
    // const centerX = (localPos.x + width * uiTransform.anchorX) / width;
    // const centerY = 1.0 - (localPos.y + height * uiTransform.anchorY) / height;

    // this.material.setProperty('center', [centerX, centerY]);
    this.waveOffset = 0.0;
  }

  update(dt: number) {
    if (!this.material) {
      return;
    }

    if (this.waveOffset > 2.0) return;

    this.waveOffset += dt/2;
    this.material.setProperty('wave_offset', this.waveOffset);
  }
}
