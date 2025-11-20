import express from 'express';
import lead from '../models/model.js'

const router = express.Router();

router.get('/leads', async (req, res) => {
    try {
        const leads = await lead.find({});
        res.status(200).json(leads)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
});

router.post('/leads', async (req, res) => {
    const {nome, telefone} = req.body
    if (!nome || !telefone){
        return res.status(400).json({ message: 'Nome e telefone são obrigatórios!' })
    }

    const numeroTratado = telefone.replace(/\D/g, '');
    if (numeroTratado.length < 10 || numeroTratado.length > 14){
        return res.status(400).json({ message: 'O número deve possuir entre 10 e 14 números!' })
    }

    try {
        const novoLead = await lead.create({
            nome: nome,
            telefone: numeroTratado
        });
        res.status(201).json({ message: 'Criado com sucesso', novoLead: novoLead })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
});

export default router;