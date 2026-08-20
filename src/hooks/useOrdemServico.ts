import { useEffect, useState } from "react";
import { OrdemServico } from "../@types";
import { ordemServicoServico } from "../service/ordemServicoService";

export function useOrdemServico() {
    const [os, setOs] = useState<OrdemServico[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function listarOs() {

        setLoading(true);
        setError(null);

        try {
            const dados = await ordemServicoServico.listar()
            setOs(dados);
        } catch (err: any) {
            setError("Não foi possível carregar as ordens de serviço.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        listarOs();
    }, [])

    return {
        os,
        loading,
        error,
        recarregar: listarOs,
    };
}