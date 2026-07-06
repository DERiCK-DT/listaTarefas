import express from "express";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = 8080;
const app = express();

const tarefas = [
  "Estudar estrutura de dados",
  "Finalizar o layout CSS do projeto",
  "Comprar café e lanche",
  "Responder os e-mails pendentes",
  "Configurar o script de automação",
];
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

app.get("/tarefas/:indice", (req, res) => {
  const indice = req.params.indice;
  const tarefa = tarefas[indice];
  res.json({ tarefa: tarefa ? tarefa : "" });
});

app.post("/tarefas", (req, res) => {
  const novaTarefa = req.body.tarefa;
  const tarefaEhValida = novaTarefa.length > 4 && novaTarefa.length < 128;
  tarefaEhValida && tarefas.push(novaTarefa);
  res.json({ sucesso: tarefaEhValida });
});

app.listen(port, () => console.log("Server tá on!"));
