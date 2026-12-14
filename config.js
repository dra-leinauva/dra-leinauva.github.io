// Dados do site (as duas páginas leem daqui). Preencha e publique de novo: o que ficar vazio não aparece.
const CONFIG = {
  whatsapp: "",   // com DDD, só números. Ex.: "67999998888"
  mensagem: "Olá, Dra. Leinauva! Vim pelo site e gostaria de mais informações.",
  instagram: "",  // @usuario ou link do perfil. Ex.: "@dra.leinauva"
  endereco: "",   // texto livre. Ex.: "Rua X, 123, Sala 4, Cidade - UF"
  crm: "Registro Médico 37272-MD",   // número e estado, e o RQE se houver. Ex.: "CRM-MS 12345"

  curso: {
    vendasAbertas: true,    // false = botões mostram "Inscrições em breve" e não levam ao checkout
    checkout: "https://payfast.greenn.com.br/epcuqtr",
    preco: "R$ 99,90",
    parcelas: "ou 12x de R$ 10,27"
  }
};
