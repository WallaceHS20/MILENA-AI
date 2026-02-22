export enum BasicResponseKeys {
    RESPONSE = "response"
}

export interface IBasicResponse {
    [BasicResponseKeys.RESPONSE]: string;
}