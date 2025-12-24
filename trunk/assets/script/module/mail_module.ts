import {_decorator,find,Node} from "cc";
import EventManager from "../manager/EventManager";
import EventConst from "../Utils/EventConst";
import netManager from "../web/netManager";
import mail_model from "../data/mail_model";
import { mail_view } from "../view/mail/mail_view";
import Utils from "../Utils/Utils";
import { ViewsManager } from "../manager/ViewsManager";
import _ from "lodash";
const { ccclass, property } = _decorator;

@ccclass("mail_module")
export default class mail_module {
    private static _instance: mail_module = null;
    private _model: mail_model = null;
    private mail_view:Node = null;

	private _callback_100001: Action = null;

    static get Instance() {
        if (this._instance === null) {
            this._instance = new this();
            this._instance._model = new mail_model();
        }
        return this._instance;
    }
    public get_model() {
        return this._model;
    }
    public init(): void {
        EventManager.Instance.on(EventConst.OPEN_MAIL_VIEW,this.open_mail_view,this);
        EventManager.Instance.on(EventConst.QUERY_100001,this.query_100001,this);
        EventManager.Instance.on(EventConst.REPLY_100001,this.reply_100001,this);
        EventManager.Instance.on(EventConst.QUERY_100002,this.query_100002,this);
        EventManager.Instance.on(EventConst.REPLY_100002,this.reply_100002,this);
        EventManager.Instance.on(EventConst.QUERY_100003,this.query_100003,this);
        EventManager.Instance.on(EventConst.REPLY_100003,this.reply_100003,this);
        EventManager.Instance.on(EventConst.QUERY_100004,this.query_100004,this);
        EventManager.Instance.on(EventConst.REPLY_100004,this.reply_100004,this);
        EventManager.Instance.on(EventConst.QUERY_100005,this.query_100005,this);
        EventManager.Instance.on(EventConst.REPLY_100005,this.reply_100005,this);
        EventManager.Instance.on(EventConst.QUERY_100006,this.query_100006,this);
        EventManager.Instance.on(EventConst.REPLY_100006,this.reply_100006,this);
        EventManager.Instance.on(EventConst.REPLY_100008,this.reply_100008,this);
        EventManager.Instance.on(EventConst.RESTART_INIT, this.restart_init, this);
    }

    private restart_init()
    {
        this.open_mail_view(false);
        this._model = null;
        this._model = new mail_model();
		this._callback_100001 = null;
    }

    public open_mail_view(val: boolean) {
        if (val) {
            if (this.mail_view == null) {
				this.mail_view = find("views").getComponent(ViewsManager).getView(1021);
				this.mail_view.setParent(find("MainCanvas/ui_layer"));
				this.mail_view.active = true;
				Utils.getPopCommonEffect(this.mail_view);
				const mailList = this._model.sortMail(this._model.mailList);
				this.mail_view.getComponent(mail_view).addMailList(mailList);
            }
        } else {
            if (this.mail_view != null) {
				const viewsManager = find("views").getComponent(ViewsManager);
				viewsManager.putView(this.mail_view);
				this.mail_view = null;
            }
        }
    }
    //获取邮件
    query_100001(callback_100001) {
		this._callback_100001 = callback_100001;
        netManager.Instance.sendMessage(100001, {});
    }

    reply_100001(data) {
		if(data && data.subject_list) {
			this._model.mailList = data.subject_list;
		}
		if (this._callback_100001 && Utils.getValueType(this._callback_100001) === "function") {
			this._callback_100001();
		}
		this._callback_100001 = null;
    }
    //读邮件
    query_100002(guid: number) {
        netManager.Instance.sendMessage(100002, { guid: guid });
    }

    reply_100002(data) {
        ////console.log("读取邮件-->", data);
		for(let i = 0; i < this._model.mailList.length; i+= 1) {
			if(this._model.mailList[i].guid === data.guid) {
				this._model.mailList[i].read_status = data.read_status;
				break;
			}
		}
        if (this.mail_view) {
            this.mail_view.getComponent(mail_view).reply100002(data);
        }
    }
    //领取附件
    query_100003(guid: number) {
        netManager.Instance.sendMessage(100003, { guid: guid });
    }

    reply_100003(data) {
        //console.log("领取邮件-->", data);
		if(data.status !== 1) {
			Utils.toast(data.message);
			return;
		}
		for(let i = 0; i < this._model.mailList.length; i+= 1) {
			if(this._model.mailList[i].guid === data.mail_subject.guid) {
				this._model.mailList[i] = data.mail_subject;
				break;
			}
		}
        if (this.mail_view) {
			this.mail_view.getComponent(mail_view).reply100003(data);
        }
    }
    //一键领取附件
    query_100004(guid: number) {
        netManager.Instance.sendMessage(100004, {});
    }

    reply_100004(data) {
        // //console.log("一键领取附件", data);
		if(data.status !== 1) {
			Utils.toast(data.message);
			return;
		}
		if(data) {
			let keyed1 = _.keyBy(this._model.mailList, 'guid');
			let keyed2 = _.keyBy(data.mail_subject_list, 'guid');
			let merged = _.merge(keyed1, keyed2);
			this._model.mailList = _.values(merged);
		}
        if (this.mail_view) {
            this.mail_view.getComponent(mail_view).reply100004(data);
        }
    }
    //一键删除
    query_100005() {
        netManager.Instance.sendMessage(100005, {});
    }

    reply_100005(data) {
        ////console.log("一键删除", data);
		if(data.status !== 1) {
			Utils.toast(data.message);
			return;
		}
		//
		if(data) {
			_.remove(this._model.mailList, (item: any)=> {
				return _.includes(data.del_guids, item.guid);
			});
			if (this.mail_view) {
				this.mail_view.getComponent(mail_view).reply100005(data);
			}
		}

    }

    //删除单个邮件
    query_100006(guid: number) {
        netManager.Instance.sendMessage(100006, { guid: guid });
    }

    reply_100006(data) {
        ////console.log("删除单个邮件", data);
		if(data.status !== 1) {
			Utils.toast(data.message);
			return;
		}
		for(let i = 0; i < this._model.mailList.length; i+= 1) {
			if(this._model.mailList[i].guid === data.guid) {
				this._model.mailList.splice(i, 1);
			}
		}
        if (this.mail_view) {
            this.mail_view.getComponent(mail_view).reply100006(data);
        }
    }
	reply_100008(data) {
		this._model.mailList.push(data.new_mail);
	}
}
