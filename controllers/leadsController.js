import { getLeadsService } from '../services/leadService.js';
import { createLeadService } from '../services/leadService.js';

async function getLeads(req, res) {
    try {
        const leads = await getLeadsService();
        return res.status(200).json(leads)
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Erro ao buscar leads' })
    }
};

async function createLead(req, res) {
    try {
        const novoLead = await createLeadService(req.body)
        return res.status(201).json({ message: 'Criado com sucesso', novoLead: novoLead, })
    } catch (error) {
        console.error(error);
        const status = error.statusCode || 500;
        return res.status(status).json({ message: error.message })
    }
};

export { getLeads, createLead };