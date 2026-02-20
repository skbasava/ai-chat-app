const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server running on ws://localhost:8080');

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (message) => {
    console.log('Received:', message.toString());
    
    try {
      const data = JSON.parse(message.toString());
      
      // Simulate streaming response
      const response = `You said: "${data.content}". This is a response from the test server.`;
      const words = response.split(' ');
      
      let currentText = '';
      words.forEach((word, index) => {
        setTimeout(() => {
          currentText += (index === 0 ? '' : ' ') + word;
          ws.send(JSON.stringify({
            type: 'token',
            content: (index === 0 ? word : ' ' + word)
          }));
          
          if (index === words.length - 1) {
            setTimeout(() => {
              ws.send(JSON.stringify({
                type: 'full',
                content: response
              }));
            }, 100);
          }
        }, index * 100);
      });
      
    } catch (err) {
      console.error('Error:', err);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
