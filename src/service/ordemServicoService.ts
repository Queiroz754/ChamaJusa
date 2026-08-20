import { OrdemServico } from "../@types";
import { api } from "./api";

export const ordemServicoServico = {
    async listar() : Promise<OrdemServico[]> {
        //REQUISICAO:
        const resposta = await api.get<OrdemServico[]>("OrdemServico");

        return resposta.data
    },

    // Criar um Union type
    // GET: Buscar uma ordem de serviço por ID 
    async buscarPorId(id: string) : Promise<OrdemServico>{
        const resposta = await api.get<OrdemServico>(`OrdemServico/${id}`);
        return resposta.data;
    },

}