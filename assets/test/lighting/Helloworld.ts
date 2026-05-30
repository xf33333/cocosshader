const {ccclass, property} = cc._decorator;

@ccclass
export default class Helloworld extends cc.Component {

    @property(cc.Label)
    label: cc.Label = null;

    @property
    text: string = 'hello';

    @property(cc.Sprite)
    bg:cc.Sprite = null;

    t = 0;
    update(dt){
        this.t+= 0.2;
        let m = this.bg.getMaterial(0);
        m.setProperty("time",this.t)
    }

    start () {
        // init logic
        this.label.string = this.text;
    }
}
