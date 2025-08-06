import { _decorator, Component, instantiate, math, Node, Prefab } from 'cc';
import { Pipe } from './Pipe';
const { ccclass, property } = _decorator;

@ccclass('PipeSpawn')
export class PipeSpawn extends Component {


    @property(Prefab)
    pipePrefab: Prefab = null;
    @property
    spawnRate: number = 0.5;

    private timer: number = 0;

    private _isSpawning: boolean = false;

    start() {

    }

    update(deltaTime: number) {
        if(this._isSpawning == false) return;
        this.timer += deltaTime;
        if (this.timer > this.spawnRate) {
            this.timer = 0;
            const pipeInst = instantiate(this.pipePrefab);
            this.node.addChild(pipeInst);
            const p = this.node.getWorldPosition();
            pipeInst.setWorldPosition(p);
            const y = math.randomRangeInt(-100, 200);
            const pLocal = pipeInst.getPosition();
            pipeInst.setPosition(pLocal.x,y,0);


        }
    }
    public pause() {
        this._isSpawning = false;
        const nodeArray = this.node.children;
        for( let i = 0;i < nodeArray.length; i++){
            const pipe = nodeArray[i].getComponent(Pipe)
            if (pipe) {
                pipe.enabled = false;
            }
        }
    }
    public startSpawning() {
        this._isSpawning = true;
    }
}


