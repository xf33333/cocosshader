import { _decorator, Component, Sprite, Vec2, Vec3, UITransform,
    Node, EventTouch, view } from 'cc';
const { ccclass, property } = _decorator;

/**
 * glass3_1 玻璃节点：背景 RT 已在外部接到 mainTexture。
 * 本脚本负责：
 *  1. 同步 resolution（sprite 屏幕像素尺寸，给 shader 计算图标大小）；
 *  2. 鼠标/手指按住拖动整个玻璃节点。
 */
@ccclass('Glass31Setup')
export class Glass31Setup extends Component {

    /** 是否允许拖动 */
    @property
    draggable: boolean = true;

    private _sprite: Sprite = null!;
    private _dragging = false;
    // 按下时：指针局部坐标 → 节点局部坐标 的固定偏移，保证拖动不跳变
    private _grabOffset = new Vec3();

    start () {
        this._sprite = this.getComponent(Sprite)!;
        this._applyMaterialParams();
        this._registerInput();
    }

    update () {
        // 节点缩放 / 视口变化时，保持折射换算系数正确
        this._applyMaterialParams();
    }

    onDestroy () {
        this._unregisterInput();
    }

    private _registerInput () {
        this.node.on(Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
    }

    private _unregisterInput () {
        this.node.off(Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.off(Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
    }

    /** UI 触点坐标 → 父节点局部坐标 */
    private _uiToParentLocal (event: EventTouch, out: Vec3): Vec3 {
        const ui = event.getUILocation();
        const parentUT = this.node.parent?.getComponent(UITransform);
        const world = new Vec3(ui.x, ui.y, 0);
        if (parentUT) {
            parentUT.convertToNodeSpaceAR(world, out);
        } else {
            out.set(world);
        }
        return out;
    }

    private _onTouchStart (event: EventTouch) {
        if (!this.draggable) return;
        this._dragging = true;
        const pointerLocal = this._uiToParentLocal(event, new Vec3());
        // 记录：节点当前位置 - 指针位置，作为拖动期间保持的偏移
        Vec3.subtract(this._grabOffset, this.node.position, pointerLocal);
    }

    private _onTouchMove (event: EventTouch) {
        if (!this._dragging) return;
        const pointerLocal = this._uiToParentLocal(event, new Vec3());
        pointerLocal.add(this._grabOffset);
        this.node.setPosition(pointerLocal);
    }

    private _onTouchEnd () {
        this._dragging = false;
    }

    /**
     * 只更新 spriteScale = sprite 在屏幕上的 UV 跨度（sprite 尺寸 / 可视区尺寸），
     * 用逻辑像素计算，DPR 在比值中自动抵消。
     * 注意：resolution 是"图标比例"基准，请在材质里手动设置（与 sprite 像素尺寸无关），不在此覆盖。
     */
    private _applyMaterialParams () {
        const mat = this._sprite.getMaterialInstance(0);
        if (!mat) return;
        const ui = this.getComponent(UITransform)!;
        const s = this.node.worldScale;
        const spriteW = ui.width * s.x;
        const spriteH = ui.height * s.y;

        const vis = view.getVisibleSize();
        mat.setProperty('spriteScale', new Vec2(spriteW / vis.width, spriteH / vis.height));
    }
}
