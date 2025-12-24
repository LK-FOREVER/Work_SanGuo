import { _decorator, Button, Component, Label, Node, Sprite } from 'cc';
import LoadUtils from '../../../Utils/LoadUtils';
import { common_user_head } from '../../../common/common_user_head';
import TxtUtils from '../../../Utils/TxtUtils';
import Utils from '../../../Utils/Utils';
import EventManager from '../../../manager/EventManager';
import EventConst from '../../../Utils/EventConst';
import player_base_module from '../../../module/player_base_module';
const { ccclass, property } = _decorator;

@ccclass('rank_item')
export class rank_item extends Component {
	@property(Sprite)
	rankSprite: Sprite = null; //名次
	@property(Node)
	userHeadNode: Node = null;
	@property(Label)
	userNameLabel: Label = null;
	@property(Node)
	noNameNode: Node = null;
	@property(Sprite)
	levelSprite: Sprite = null; //段位
	@property(Label)
	levelLabel: Label = null;
	@property(Sprite)
	valueSprite: Sprite = null;
	@property(Label)
	valueLabel: Label = null;

	private _data = null;
	private _player_info = null;
	// pageindex * 100 + 1
	// 0:  1     2    3   4
	// 1: 101  102  103 ...
	// 2: 201  202  203 ...
	init(data, pageIndex: number, index: number,rank_id:number) {
		if(pageIndex === 0) {
			if((data && data[index] && data[index].rank === 1) || index === 0) {
				this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_21");
				this.rankSprite.node.getChildByName("Label").active = false;
			} else if((data && data[index] && data[index].rank === 2) || index === 1) {
				this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_22");
				this.rankSprite.node.getChildByName("Label").active = false;
			} else if((data && data[index] && data[index].rank === 3) || index === 2) {
				this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_23");
				this.rankSprite.node.getChildByName("Label").active = false;
			} else {
				this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_9");
				this.rankSprite.node.getChildByName("Label").active = true;
				//this.rankSprite.node.getChildByName("Label").getComponent(Label).string = (pageIndex * 100 + index + 1) + "";
			}
		} else {
			this.rankSprite.spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_9");
			this.rankSprite.node.getChildByName("Label").active = true;
		}	
		
		if(!data || !data[index]) {
			this.noNameNode.active = true;
			this.userNameLabel.node.active = false;
			this.levelLabel.node.active = false;
			this.userHeadNode.active = false;
			if(this.levelSprite) {
				this.levelSprite.node.active = false;
			}
			
			this.valueSprite.node.active = false;
			this.valueLabel.node.active = false;
			this.rankSprite.node.getChildByName("Label").getComponent(Label).string = (pageIndex * 100 + index + 1) + "";
		} else {
			this._data = data[index];
			this.noNameNode.active = false;
			this.userHeadNode.active = true;
			this.userHeadNode.getComponent(common_user_head).init(this._data.other_player);
			this.userNameLabel.node.active = true;
			this.userNameLabel.string = this._data.other_player.nickname;
			if(this.levelSprite) {
				this.levelSprite.node.active = true;
				this.levelLabel.node.active = true;
				const playerRankConf = TxtUtils.Instance.getPlayerRankConfByScore(rank_id == 1004?this._data.other_player.power:this._data.value1);
				this.levelLabel.string = playerRankConf.rank_name;
				//const rankScale = rank_utils.getScaleByRankGrade(playerRankConf.rank_grade);
				//this.levelSprite.node.setScale(rankScale, rankScale, 1);
			}
			this.valueLabel.node.active = true;
			this.valueLabel.string = Utils.changeNumber(rank_id == 1004?this._data.other_player.power:this._data.value1, 1);
			this.userHeadNode.getChildByName("avatar_bg").on(Button.EventType.CLICK, this.btn_avatar, this);
			this.rankSprite.node.getChildByName("Label").getComponent(Label).string = this._data.rank;
		}
		
 	}
	 btn_avatar(event) {
		const _playerId = this._data.other_player.player_id;
		const player_id = player_base_module.Instance.get_model().base_info.player_id;
		EventManager.Instance.emit(EventConst.OPEN_PLAYER_INFO_VIEW, true, _playerId === player_id, this._data.other_player)
	 }
}


