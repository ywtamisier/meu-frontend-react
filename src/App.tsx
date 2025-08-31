import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [mensagens, setMensagens] = useState<string[]>([]);

  useEffect(() => {
    fetch('http://localhost:1337/api/hellos')
      .then((res) => res.json())
      .then((data) => {
        if (data.data && data.data.length > 0) {
          // Filtra apenas mensagens definidas
          const msgs = data.data
            .map((item: any) => item.attributes?.mensagem)
            .filter((msg: string | undefined) => !!msg);
          setMensagens(msgs.length > 0 ? msgs : ['Nenhuma mensagem encontrada.']);
        } else {
          setMensagens(['Nenhuma mensagem encontrada.']);
        }
      });
  }, []);

  return (
    <div>
      <h1>Hello World com Strapi + React</h1>
      <ul>
        {mensagens.map((msg, idx) => (
          <li key={idx}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
