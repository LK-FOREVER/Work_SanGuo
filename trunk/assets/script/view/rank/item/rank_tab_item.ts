import { _decorator, Color, Component, Label, Node, Sprite } from 'cc';
import rank_view from '../rank_view';
import LoadUtils from '../../../Utils/LoadUtils';
const { ccclass, property } = _decorator;

@ccclass('rank_tab_item')
export class rank_tab_item extends Component {
	@property(Label)
    tabNameLabel: Label = null;
	private _parent: Node = null;
	private _rankId: number = 0;

    public init(parent: Node, rankId, shopConfig) {
		this._parent = parent;
        this._rankId = rankId;
        this.tabNameLabel.string = shopConfig.name;
    }

	public clickTab() {
        this._parent.getComponent(rank_view).clickLeftTab(this._rankId);
    }

	public setSelectedSprite(selected: boolean) {
        if (selected) {
            this.node.getComponent(Sprite).spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_tab1_2");
			this.tabNameLabel.color = new Color("#5a2822");
			this.tabNameLabel.node.getComponent(Label).enableOutline = true;
        } else {
            this.node.getComponent(Sprite).spriteFrame = LoadUtils.Instance.rank.getSpriteFrame("rank_tab1_1");
			this.tabNameLabel.color = new Color("#d9a475");
			this.tabNameLabel.node.getComponent(Label).enableOutline = false;
        }
    }
}


