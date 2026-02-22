export enum PostSendMessageParamsKeys {
    TEXT = "text",
    TIME = "time",
    ID = "id",
    SENDER = "sender",
    TYPE_MESSAGE = "type_message"
}

export enum SenderKey {
    USER = 1,
    BUDDY 
}

export enum TypeMessageKey {
    TEXT = 1,
    VOICE
}

export interface ISendMessageParams {
    [PostSendMessageParamsKeys.TEXT]: string;
    [PostSendMessageParamsKeys.TIME]: string;
    [PostSendMessageParamsKeys.ID]: number;
    [PostSendMessageParamsKeys.TYPE_MESSAGE]: TypeMessageKey;
    [PostSendMessageParamsKeys.SENDER]: SenderKey;
}

