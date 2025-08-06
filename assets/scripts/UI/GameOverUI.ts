import { _decorator, Component, director, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameOverUI')
export class GameOverUI extends Component {
    @property(Label)
    curScoreLabel: Label = null;
    @property(Label)
    bestScoreLabel: Label = null;
    @property(Node)
    newSprite:Node = null;
    
    @property(Node)
    medalArray:Node[] = []

    public show(curScore: number, bestScore: number) {
        this.node.active = true;
        this.curScoreLabel.string = curScore.toString();
        this.bestScoreLabel.string  = bestScore.toString();
        if (curScore > bestScore) {
            this.newSprite.active = true;
        }else {
            this.newSprite.active = false;
        }
        // 显示奖牌
        const index = curScore/10;
        let indexInt = Math.floor(index);
        if(indexInt > 3) {
            indexInt = 3;
        }
        this.medalArray[indexInt].active = true;
    }
    public hide() {
        this.node.active = false;
    }
    onPlayButtonClick() {
        //重新加载场景（游戏重启）
        director.loadScene(director.getScene().name);
    }
}


