import { useEffect, useState } from "react";
import { OrdemServico } from "../@types";
import { ordemServicoServico } from "../service/ordemServicoService";

export function useDetalheOS(id: string) {
    //estados, funções que cham as func que fazem as requisições,
    //useEffect

    const[os, setOs] = useState<OrdemServico | null>(null);

    async function carregarOs() {
        try {
            
            const dados = await ordemServicoServico.buscarPorId(id);
            setOs(dados);
        } catch(error) {
            console.log("Não foi possivel carregar os detalhes da ordem de serviço.")
        }
    }

    useEffect(() => {
            carregarOs();
    },[])

    return os;
}