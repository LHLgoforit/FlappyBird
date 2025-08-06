import { _decorator, AudioClip, Component, Label, Node } from 'cc';
import { Bird } from './Bird';
import { MoveBg } from './MoveBg';
import { PipeSpawn } from './PipeSpawn';
import { GameReadyUI } from './UI/GameReadyUI';
import { GameData } from './GameData';
import { GameOverUI } from './UI/GameOverUI';
import { AudioMgr } from './AudioMgr';
const { ccclass, property } = _decorator;


enum GameStatus {
    Ready,
    Gaming,
    GameOver
}

@ccclass('GameManager')
export class GameManager extends Component {

    private static _inst: GameManager = null;
    public static inst() {
        return this._inst;
    }

    @property
    moveSpeed: number = 100;

    @property(Bird)
    bird: Bird = null;

    @property(MoveBg)
    bgMoving: MoveBg = null;

    @property(MoveBg)
    landMoving: MoveBg = null;

    @property(PipeSpawn)
    pipeSpawn: PipeSpawn = null;

    @property(GameReadyUI)
    gameReadyUI: GameReadyUI = null;

    @property(Node)
    gamingUI: Node = null;

    @property(Label)
    scoreLabel: Label = null;
    
    @property(AudioClip)
    bgAudio: AudioClip = null;

    @property(AudioClip)
    gameOverAudio: AudioClip = null;

    @property(GameOverUI)
    gameOverUI: GameOverUI = null;
    curGs: GameStatus = GameStatus.Ready;
    onLoad() {
        GameManager._inst = this;
    }

    protected start(): void {
        this.transitionToReadyStatus();
        AudioMgr.inst.play(this.bgAudio);
    }

    transitionToReadyStatus() {
        this.curGs = GameStatus.Ready;
        this.bird.disableControl();
        this.bgMoving.disableMoving();
        this.landMoving.disableMoving();
        this.pipeSpawn.pause();
        this.gamingUI.active = false;
        this.gameOverUI.hide();
        this.gameReadyUI.node.active = true;
        GameData.resetScore();
   }
    transitionToGamingStatus() {
        this.curGs = GameStatus.Gaming;
        this.bird.enableControl();
        this.bgMoving.enableMoving();
        this.landMoving.enableMoving();
        this.pipeSpawn.startSpawning();
        if (this.gameReadyUI) {
            this.gameReadyUI.node.active = false;
        }
        this.gamingUI.active = true;
    }
    transitionToGameOverStatus() {
        if (this.curGs == GameStatus.GameOver)return;
        this.curGs = GameStatus.GameOver;
        this.bird.disableControlNotRGD();
        this.bgMoving.disableMoving();
        this.landMoving.disableMoving();
        this.pipeSpawn.pause();
        this.gamingUI.active = false;
        this.gameOverUI.show(GameData.getScore(), GameData.getBestScore());
        GameData.saveScore();
        AudioMgr.inst.stop();
        AudioMgr.inst.playOneShot(this.gameOverAudio);
    }


    addScore(count: number = 1) {
        GameData.addScore();
        this.scoreLabel.string = GameData.getScore().toString();
    }

}


