import { openDB } from 'idb';

async function createDB() {
  const db = await openDB('banco', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('pessoas')) {
        db.createObjectStore('pessoas', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
  console.log('Banco criado com sucesso!');
  return db;
}

async function addData(nome, idade) {
  const db = await createDB();
  const tx = db.transaction('pessoas', 'readwrite');
  const store = tx.objectStore('pessoas');
  await store.add({ nome, idade });
  await tx.done;
  console.log('Pessoa adicionada!');
}
async function getData() {
    if(db == undefined){
        showResult("O banco de dados esta fechado");
        return;
    }
    const tx = await db.transaction('pessoas','readonly')
    const store = tx.objectStore('pessoas');
    const value = await store.getALL();
    if(value){
        showResult("Dados do banco:" + JSON.stringify(value))
    }else{
        showResult("nao ha nenhum dado no banco")
    }
}
function showResult(text){
    document.querySelector('output').innerHTML =text;
}
