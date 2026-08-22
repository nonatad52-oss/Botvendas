const express = require('express');
const app = express();
app.use(express.json());

// Essa rota serve para a Meta verificar se nosso bot é verdadeiro
app.get('/webhook', (req, res) => {
  const VERIFY_TOKEN = 'MEU_SEGREDO_123'; // Usaremos isso depois
  
  let mode = req.query['hub.mode'];
  let token = req.query['hub.verify_token'];
  let challenge = req.query['hub.challenge'];
    
  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('✅ WEBHOOK VERIFICADO!');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  } else {
    res.status(200).send('O motor do Bot está funcionando!');
  }
});

// Essa rota é onde as mensagens dos clientes vão chegar
app.post('/webhook', (req, res) => {
  console.log('📩 Mensagem recebida:', JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
