import { _decorator, Component, Label, Node, Sprite } from 'cc';
import LoadUtils from '../Utils/LoadUtils';
const { ccclass, property } = _decorator;

@ccclass('common_user_head')
export class common_user_head extends Component {
	@property(Sprite)
	avatarSprite: Sprite = null;
	@property(Label)
	vipLvLabel: Label = null;
	@property(Label)
	lvLabel: Label = null;

	init(playerData, flipX = false) {
		if(!playerData) {
			this.avatarSprite.node.active = false;
			this.vipLvLabel.node.parent.active = false;
			this.lvLabel.node.active = false;
			return;
		}
		this.avatarSprite.node.active = true;
		if(flipX) {
			this.avatarSprite.node.setScale(-1, 1);
		}
		this.vipLvLabel.node.parent.active = true;
		if(playerData.vip_lv !== undefined) {
			this.vipLvLabel.string = playerData.vip_lv;
		} else if(playerData.vip !== undefined) {
			this.vipLvLabel.string = playerData.vip;
		}
		
		this.lvLabel.node.active = true;
		this.lvLabel.string = playerData.lv;
	}
}


