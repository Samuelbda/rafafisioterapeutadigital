/* Rafaela Evangelista — JS simples */
document.getElementById('year').textContent = new Date().getFullYear();

// Máscara de telefone
const tel = document.getElementById('telefone');
tel?.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').slice(0,11);
  if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/,'($1) $2-$3');
  else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4,5})(\d{0,4}).*/,'($1) $2-$3');
  else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})/,'($1) $2');
  e.target.value = v;
});

// Envio para WhatsApp
const form = document.getElementById('form');
const hint = document.getElementById('hint');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form).entries());
  if (!f.nome || !f.telefone || !f.tipo) {
    hint.textContent = 'Preencha nome, telefone e tipo de atendimento.';
    hint.className = 'hint err';
    return;
  }
  const msg =
`Olá Rafaela! Meu nome é ${f.nome}.
Gostaria de agendar um atendimento.

Tipo: ${f.tipo}
Telefone: ${f.telefone}

${f.mensagem || ''}`;
  hint.textContent = 'Abrindo o WhatsApp…';
  hint.className = 'hint';
  window.open(`https://wa.me/5533991392102?text=${encodeURIComponent(msg)}`,'_blank');
});
