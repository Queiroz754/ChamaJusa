import AsyncStorage from "@react-native-async-storage/async-storage";

import { api } from "./api";
import { Login, LoginResponse } from "../@types/authentication";

const TOKEN_KEY = '@chama_jussa:token';

export const autenticacaoService = {

    async login(dados : Login) : Promise<LoginResponse>{
        //com essas {} ele muda o tipo da "data" para LoginResponse
        const {data} = await api.post<LoginResponse>("Autenticacao/login", dados);
        if(data.token){
            //token -> "localstorage" (só que no react native)
            await AsyncStorage.setItem(process.env.EXPO_PUBLIC_TOKEN_KEY, data.token)
        }
        return data;
    },

    async logout(): Promise<void> {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },

  async getToken(): Promise<string | null> {
    return AsyncStorage.getItem(TOKEN_KEY);
  },
}