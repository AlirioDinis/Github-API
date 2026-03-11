//Verificando se o browser tem suporte para o fetch.API

if(self.fetch) {
    console.log("Tem suporte!")
} else {
    console.log("Não tem suporte.")
}

//Fetch request na API do Github
//Fetch API

const UserName = 'aliriodinis'

fetch(`https://api.github.com/users/${UserName}`)
  .then(response => {
    if (!response.ok) {
      throw new Error("Erro HTTP: " + response.status);
    }
    return response.json();
  })
  //O 'data.login' é um parametro de requisição.
  .then(data => {
    console.log("O nome do Usuário é :",data.login);
  })
  .catch(err => {
    console.error("Aconteceu um erro:", err.message);
  });