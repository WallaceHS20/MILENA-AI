import { ServiceApi } from ".";
import type { ISendMessageParams } from "../interfaces/chat";
import { BaseService } from "./BaseService";


export class ChatService extends BaseService {
    static {
        this.setPrefix("/chat")
    }

    public static postMessage = async (params: ISendMessageParams) => {
        try {
            const response = await ServiceApi.post<ISendMessageParams>(this.endpoint('/send_message'), params);
            
            return response.data
        } catch (error) {
            throw error
        }
    }
}