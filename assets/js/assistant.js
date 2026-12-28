// Motor del asistente. El contenido se administra desde assistant-config.js.
(() => {
  const config = window.ASSISTANT_CONFIG;
  const panel = document.getElementById('assistantPanel');
  const launcher = document.getElementById('assistantLauncher');
  const close = document.getElementById('assistantClose');
  const messages = document.getElementById('assistantMessages');
  const options = document.getElementById('assistantOptions');
  const form = document.getElementById('assistantForm');
  const input = document.getElementById('assistantText');

  function addMessage(text, who = 'bot') {
    const el = document.createElement('div');
    el.className = `message ${who === 'user' ? 'user-message' : 'bot-message'}`;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }
  function showGroup(groupName = 'inicio') {
    options.replaceChildren();
    (config.groups[groupName] || config.groups.inicio).forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.label;
      button.addEventListener('click', () => choose(item));
      options.appendChild(button);
    });
  }
  function choose(item) {
    addMessage(item.label, 'user');
    addMessage(item.answer);
    if (item.action === 'contact') {
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
      showGroup('contacto');
    } else if (item.action === 'email') {
      window.location.href = 'mailto:hola@paginasmexico.com?subject=Informaci%C3%B3n%20sobre%20mi%20p%C3%A1gina%20web';
      showGroup(item.next || 'inicio');
    } else {
      showGroup(item.next || 'inicio');
    }
  }
  function openPanel() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    launcher.setAttribute('aria-expanded', 'true');
    input.focus();
  }
  function closePanel() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    launcher.setAttribute('aria-expanded', 'false');
  }
  launcher.addEventListener('click', () => panel.classList.contains('open') ? closePanel() : openPanel());
  close.addEventListener('click', closePanel);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    addMessage(value, 'user');
    input.value = '';
    const normalized = value.toLocaleLowerCase('es');
    const allItems = Object.values(config.groups).flat();
    const match = allItems.find(item => item.label.toLocaleLowerCase('es').includes(normalized) || normalized.includes(item.label.toLocaleLowerCase('es')));
    if (match) choose({ ...match, label: 'Ver respuesta: ' + match.label });
    else {
      addMessage(config.fallback);
      showGroup('inicio');
    }
  });
  showGroup('inicio');
})();
