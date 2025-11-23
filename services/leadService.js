import lead from '../models/model.js'
import tratarTelefone from '../utils/tratamentoNumero.js';
import { getEstadoPorDDD } from '../utils/dddEstado.js';


async function getLeadsService(){
    const leads = await lead.find({});
    return leads
}

async function createLeadService(data){
    const { nome, telefone, origem} = data;
    if (!nome || !telefone){
        const error = new Error('Nome e telefone são obrigatórios');
        error.statusCode = 400;
        throw error;
    }

    const numeroTratado = tratarTelefone(telefone);

    if (numeroTratado.length < 10 || numeroTratado.length > 14){
        const error = new Error('O número deve possuir entre 10 e 14 números')
        error.statusCode = 400;
        throw error;
    }

    const estado = getEstadoPorDDD(numeroTratado)

    try {
        const novoLead = await lead.create({
            nome,
            telefone: numeroTratado,
            origem: origem,
            estado
        });

        return novoLead;
    } catch (error) {
        if(error.code === 11000){
            const err = new Error('Já existe um lead cadastrado com esse telefone!');
            err.statusCode = 400;
            throw err;
        }
    }
}


export { getLeadsService, createLeadService }; 