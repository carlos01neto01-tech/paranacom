// Edite este arquivo para atualizar o WhatsApp e conectar outras emissoras.
(() => {
const SITE = Object.freeze({
  name: 'Paranácom',
  whatsapp: '5544991655252',
  livePlayerOrigin: 'https://player.jmvstream.com',
  stations: [
    { id: 'maringa', city: 'Maringá', name: 'TV Maringá', channel: 'TV Ingá', embed: 'https://player.jmvstream.com/avj/cYey2QwBA2cuR2rrqvlJc2cl2mPP2Z', source: 'https://tvinga.com.br/' },
    { id: 'londrina', city: 'Londrina', name: 'TV Londrina', channel: null, embed: null, source: null },
    { id: 'mandaguari', city: 'Mandaguari', name: 'TV Mandaguari', channel: null, embed: null, source: null },
    { id: 'paranavai', city: 'Paranavaí', name: 'TV Paranavaí', channel: null, embed: null, source: null }
  ],
  institutionalVideo: null,
  allowedPlayerHosts: ['player.jmvstream.com', 'www.youtube-nocookie.com', 'www.youtube.com'],
  contactMessages: {
    atendimento: 'Olá, Paranácom! Gostaria de falar com a emissora.',
    comercial: 'Olá, Paranácom! Quero conhecer as oportunidades de publicidade na rede.',
    rede: 'Olá, Paranácom! Quero conhecer as possibilidades de integrar minha emissora à rede.'
  }
});

const PLATFORMS = Object.freeze([
  { id: 'roku', label: 'Roku TV', lines: ['Roku TV'], icon: 'monitor', heading: 'A Paranácom na sua Roku TV.', device: 'device-tv.svg', steps: ['Abra a loja de canais da sua Roku TV e procure pela Paranácom.', 'Confira a disponibilidade para o seu modelo e região.', 'Se precisar de ajuda para encontrar a emissora, fale com a nossa equipe.'], button: 'Consultar disponibilidade', available: false },
  { id: 'android', label: 'Android TV', lines: ['Android TV'], icon: 'monitor', heading: 'Mais perto, também na Android TV.', device: 'device-tv.svg', steps: ['Na loja de aplicativos da sua televisão, procure pela Paranácom.', 'A compatibilidade e a disponibilidade podem variar conforme o aparelho.', 'Nossa equipe pode orientar você sobre as opções de acesso.'], button: 'Consultar disponibilidade', available: false },
  { id: 'lg', label: 'LG Content Store', lines: ['LG Content', 'Store'], icon: 'store', heading: 'Sua programação na TV LG.', device: 'device-tv.svg', steps: ['Acesse a LG Content Store na sua Smart TV.', 'Verifique a disponibilidade da Paranácom para o seu modelo e região.', 'Não encontrou? Converse com a emissora para receber orientação.'], button: 'Consultar disponibilidade', available: false },
  { id: 'samsung', label: 'Samsung Smart TV', lines: ['Samsung', 'Smart TV'], icon: 'monitor', heading: 'Acompanhe pela sua Samsung Smart TV.', device: 'device-tv.svg', steps: ['Abra a loja de aplicativos da sua Samsung Smart TV.', 'Consulte a disponibilidade da Paranácom para o seu aparelho.', 'Fale com a equipe caso precise de ajuda para acessar a programação.'], button: 'Consultar disponibilidade', available: false },
  { id: 'celular', label: 'Celular e tablet', lines: ['Celular', 'e tablet'], icon: 'phone', heading: 'A Paranácom acompanha o seu ritmo.', device: 'device-phone.svg', steps: ['Abra este site no navegador do seu celular ou tablet.', 'Toque em Assistir à emissora e escolha a cidade.', 'Ative o som no player quando quiser acompanhar a transmissão.'], button: 'Assistir ao vivo', available: true },
  { id: 'navegador', label: 'Navegador', lines: ['Navegador'], icon: 'globe', heading: 'Dê o play, direto no navegador.', device: 'device-browser.svg', steps: ['Clique em Assistir à emissora para abrir o player.', 'Escolha a cidade entre as opções disponíveis.', 'Use o modo de tela cheia do player para ampliar a transmissão.'], button: 'Assistir ao vivo', available: true }
]);
window.ParanacomConfig = Object.freeze({ SITE, PLATFORMS });
})();
