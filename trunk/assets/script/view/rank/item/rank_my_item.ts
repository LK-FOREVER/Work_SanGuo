import { _decorator, Button, Color, Component, Label, Node, Sprite } from 'cc';
import LoadUtils from '../../../Utils/LoadUtils';
import { common_user_head } from '../../../common/common_user_head';
import TxtUtils from '../../../Utils/TxtUtils';
import Utils from '../../../Utils/Utils';
import player_base_module from '../../../module/player_base_module';
import EventConst from '../../../Utils/EventConst';
import EventManager from '../../../manager/EventManager';
const { ccclass, property } = _decorator;

@ccclass('rank_my_item')
export class rank_my_item extends Component {
	@property(Sprite)
	rankSprite: Sprite = null; //名次
	@property(Node)
	userHeadNode: Node = null;
	@property(Label)
	userNameLabel: Label = null;
	@property(Sprite)
	levelSprite: Sprite = null; //段位
	@property(Label)
	levelLabel: Label = null;
	@property(Sprite)
	valueSprite: Sprite = null;
	@property(Label)
	valueLabel: Label = null;
	@property(Node)
	noNameNode: Node = null;

	private _data = null;

	init(data, rankId) {
		this._data = data;
		console.log("rank_my_item data =", data);
		const rank = data.rank; //名次
		if(rank === 1) {
			this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_21");
			this.rankSprite.node.getChildByName("Label").active = false;
		} else if(rank === 2) {
			this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_22");
			this.rankSprite.node.getChildByName("Label").active = false;
		} else if(rank === 3) {
			this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_23");
			this.rankSprite.node.getChildByName("Label").active = false;
		} else {
			this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_9");
			this.rankSprite.node.getChildByName("Label").active = true;
			if(rank === 0 ) {
				this.rankSprite.node.getChildByName("Label").getComponent(Label).string = "未上榜";
			} else {
				this.rankSprite.node.getChildByName("Label").getComponent(Label).string = rank;
			}
		}
		this.userHeadNode.setScale(0.6, 0.6, 1);
		this.userHeadNode.getComponent(common_user_head).init(data.other_player);
		this.userNameLabel.fontSize = 28;
		this.userNameLabel.color = new Color("#f4d7a5");
		this.userNameLabel.string = data.other_player.nickname;
		if(this.levelSprite) {
			const playerRankConf = TxtUtils.Instance.getPlayerRankConfByScore(data.value1);
			this.levelSprite.spriteFrame = LoadUtils.Instance.common.getSpriteFrame(playerRankConf.rank_grade_icon);
			this.levelLabel.fontSize = 28;
			this.levelLabel.color = new Color("#f4d7a5");
			this.levelLabel.string = playerRankConf.rank_name;
			//const rankScale = rank_utils.getScaleByRankGrade(playerRankConf.rank_grade);
			//this.levelSprite.node.setScale(rankScale, rankScale, 1);
			
		}
		this.valueLabel.fontSize = 28;
		this.valueLabel.color = new Color("#f4d7a5");
		this.valueLabel.string = Utils.changeNumber(data.value1);

		this.userHeadNode.getChildByName("avatar_bg").on(Button.EventType.CLICK, this.btn_avatar, this)
	}


	btn_avatar(event) {
		const _playerId = this._data.other_player.player_id;
		const player_id = player_base_module.Instance.get_model().base_info.player_id;
		EventManager.Instance.emit(EventConst.OPEN_PLAYER_INFO_VIEW, true, _playerId === player_id, this._data.other_player);
	}
}


