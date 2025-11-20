import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import dns from 'dns';
import router from './routers/leadsRoutes.js'

dotenv.config();

// Configurar DNS para usar servidores públicos (resolve problemas de DNS local)
// Tive problemas para conectar localmente, e com muita luta, descobri que era na resolução do dns
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())

app.use('/', router)


async function startServer() {
  try {
    const mongoUri = process.env.MONGO_URI;
    
    if (!mongoUri) {
      throw new Error('MONGO_URI não encontrada nas variáveis de ambiente');
    }

    console.log('🔄 Conectando ao MongoDB...');
    
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // Força IPv4
    });
    
    console.log('✅ Conectado ao MongoDB Atlas');
    console.log('📊 Banco de dados:', mongoose.connection.name);

    app.listen(PORT, () => {
      console.log(`🚀 Servidor escutando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log('❌ Erro na conexão com MongoDB:');
    console.log('📝 Detalhes do erro:', error.message);
    console.log('🔧 Código do erro:', error.code);
    process.exit(1);
  }
}

startServer();