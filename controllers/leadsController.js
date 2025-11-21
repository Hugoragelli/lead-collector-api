import lead from '../models/model.js'
import tratarTelefone from '../utils/tratamentoNumero.js';
import { getEstadoPorDDD } from '../utils/dddEstado.js'


async function getLeads(req, res) {
    try {
        const leads = await lead.find({});
        res.status(200).json(leads)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
};

async function createLead(req, res) {
    const {nome, telefone} = req.body

    if (!nome || !telefone){
        return res.status(400).json({ message: 'Nome e telefone são obrigatórios!' })
    }

    const numeroTratado = tratarTelefone(telefone);

    if (numeroTratado.length < 10 || numeroTratado.length > 14){
        return res.status(400).json({ message: 'O número deve possuir entre 10 e 14 números!' })
    }

    const estado = getEstadoPorDDD(numeroTratado)

    try {
        const novoLead = await lead.create({
            nome,
            telefone: numeroTratado,
            estado: estado
        });
        res.status(201).json({ message: 'Criado com sucesso', novoLead: novoLead })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
};

export { getLeads, createLead };