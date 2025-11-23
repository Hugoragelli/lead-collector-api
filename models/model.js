import mongoose from 'mongoose';

const schemaLead = new mongoose.Schema({
    id: {type: mongoose.Schema.Types.ObjectId},
    nome: {type: String, required: true},
    telefone: {type: String, required: true, unique: true},
    origem: {type: String},
    estado: {type: String}
});

const lead = mongoose.model('leads', schemaLead);

export default lead;