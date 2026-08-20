// Listagem de os - para os cards e tela de detalhamento

export interface OrdemServico{
    osId: number,
    nomeItem: string,
    solicitanteNome: string,
    dtCriacao: string,
    localizacaoNome: string,
    descricao: string,
    imagem?: string,
    statusNome: string,
    filaNome: string
}




//? Response do endPoint get/api/OrdemServico

// [
//   {
//     "osId": 0,
//     "nomeItem": "string",
//     "solicitante": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
//     "solicitanteNome": "string",
//     "dtCriacao": "2026-08-19T11:22:03.634Z",
//     "localizacaoId": 0,
//     "localizacaoNome": "string",
//     "descricao": "string",
//     "imagem": "string",
//     "statusId": 0,
//     "statusNome": "string",
//     "filaId": 0,
//     "filaNome": "string"
//   }
// ]