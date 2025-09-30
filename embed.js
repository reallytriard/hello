// embed.js
const container = document.createElement('div');
container.innerHTML = `
  <h2>Hello from script embed!</h2>
  <p>This content was injected by embed.js</p>
`;
document.body.appendChild(container);
