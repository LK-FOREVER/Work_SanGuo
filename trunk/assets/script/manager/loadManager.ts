// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html
// //功能模块

import { _decorator, Component, Prefab, instantiate, find, director, sys, Node, sp, Vec3, view, game, Game } from "cc";
const { ccclass, property } = _decorator;
import LoadUtils from "../Utils/LoadUtils";
import EventManager from "./EventManager";
import EventConst from "../Utils/EventConst";
import login_module from "../module/login_module";
import player_base_module from "../module/player_base_module";
import mainui_module from "../module/mainui_module";
import friend_module from "../module/friend_module";
import chat_module from "../module/chat_module";
import notice_module from "../module/notice_module";
import mail_module from "../module/mail_module";
import rank_module from "../module/rank_module";
import { loading_view } from "../view/loading/loading_view";

// //总加载脚本，先加载资源才执行其他所有的逻辑

@ccclass("loadManager")
export default class loadManager extends Component {
    @property(Prefab)
    loading_prefab: Prefab | null = null;

    private loadingview: Node = null;

    onLoad() {
		// game.frameRate = 60;
		this.init();
    }

	private init() {
		EventManager.Instance.on(EventConst.OPEN_LOADING_VIEW,this.open_loading_view,this);
		this.open_loading_view(true);
		this.hotUpdateFinished();

	}

	private hotUpdateFinished() {
		director.addPersistRootNode(this.node);
		this.init_game_module();
		EventManager.Instance.emit(EventConst.GAME_RES_START_LOAD, "startLoadRes");
		
        LoadUtils.Instance.load();
	}

    private open_loading_view(val: boolean) {
        if (val) {
			if(!this.loadingview) {
				this.loadingview = instantiate(this.loading_prefab);
				this.loadingview.setParent(find("MainCanvas/ui_layer"));
				this.loadingview.getComponent(loading_view).init();
			}
        } else {
            if (this.loadingview && this.loadingview.isValid) {
                this.loadingview.destroy();
                this.loadingview = null;
            }
        }
    }
    /**
     *
     *注册模块控制器
     */
    private init_game_module() {
        login_module.Instance.init();
        player_base_module.Instance.init();
        mainui_module.Instance.init();
        friend_module.Instance.init();
        chat_module.Instance.init();
        notice_module.Instance.init();
        mail_module.Instance.init();
		rank_module.Instance.init();
    }

	protected onDestroy(): void {
		EventManager.Instance.off(EventConst.OPEN_LOADING_VIEW,this.open_loading_view,this);
		this.open_loading_view(false);
	}
}
