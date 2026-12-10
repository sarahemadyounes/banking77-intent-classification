const form = document.querySelector('#request-form');
const model = document.querySelector('#model');
const message = document.querySelector('#request');
const live = document.querySelector('#live');
const button = document.querySelector('#predict');
const statusText = document.querySelector('#request-status');
const emptyState = document.querySelector('#empty-state');
const emptyMessage = document.querySelector('#empty-message');
const result = document.querySelector('#result');
const examples = [...document.querySelectorAll('.example')];
const labels = {
  card_arrival: 'Card arrival', card_delivery_estimate: 'Card delivery estimate',
  activate_my_card: 'Activate my card', card_not_working: 'Card not working',
  lost_or_stolen_card: 'Lost or stolen card', change_pin: 'Change PIN',
  pin_blocked: 'PIN blocked', cancel_transfer: 'Cancel transfer', pending_transfer: 'Pending transfer',
  failed_transfer: 'Failed transfer', transfer_not_received_by_recipient: 'Transfer not received by recipient',
  transfer_fee_charged: 'Transfer fee charged',
};
const percent = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 1 });
let activeRequest;
let timer;
let revision = 0;

function showEmpty(hint) {
  result.hidden = true;
  emptyState.hidden = false;
  emptyMessage.textContent = hint;
}

function clearPending() {
  clearTimeout(timer);
  activeRequest?.abort();
  revision += 1;
}

function updateButton() {
  button.disabled = message.disabled || message.value.trim().length === 0;
  document.querySelector('#length').textContent = `${message.value.length} / ${message.maxLength}`;
}

function renderPrediction(prediction) {
  document.querySelector('#intent').textContent = labels[prediction.label] ?? prediction.label;
  document.querySelector('#result-model').textContent = model.selectedOptions[0].textContent;
  document.querySelector('#confidence-text').textContent = percent.format(prediction.confidence);
  document.querySelector('#confidence-meter').value = prediction.confidence;
  document.querySelector('#latency').textContent = `${prediction.latency_ms.toFixed(1)} ms · model processing time`;
  const suggestions = prediction.alternatives.map(({ label, confidence }) => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const score = document.createElement('strong');
    name.textContent = labels[label] ?? label;
    score.textContent = percent.format(confidence);
    row.append(name, score);
    return row;
  });
  document.querySelector('#alternatives').replaceChildren(...suggestions);
  emptyState.hidden = true;
  result.hidden = false;
}

async function predict() {
  clearPending();
  if (button.disabled) return;
  const currentRevision = revision;
  const controller = new AbortController();
  activeRequest = controller;
  showEmpty('Predicting…');
  statusText.textContent = '';
  try {
    const response = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message.value.trim(), model: model.value }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('The request could not be classified. Try again.');
    const prediction = await response.json();
    if (currentRevision === revision) renderPrediction(prediction);
  } catch (error) {
    if (error.name === 'AbortError' || revision !== currentRevision) return;
    statusText.textContent = 'Prediction unavailable. Check the local server and try again.';
    showEmpty('The prediction will appear here.');
  }
}

function schedulePrediction() {
  clearPending();
  updateButton();
  statusText.textContent = '';
  if (button.disabled) {
    showEmpty('Enter a message to see its predicted intent.');
  } else if (live.checked) {
    showEmpty('Waiting for you to finish typing…');
    timer = setTimeout(predict, 350);
  } else {
    showEmpty('Choose Predict intent to classify the message.');
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  predict();
});
message.addEventListener('input', schedulePrediction);
model.addEventListener('change', schedulePrediction);
live.addEventListener('change', schedulePrediction);
examples.forEach((example) => example.addEventListener('click', () => {
  message.value = example.dataset.text;
  schedulePrediction();
}));

async function loadModels() {
  try {
    const response = await fetch('/models');
    if (!response.ok) throw new Error('Model list unavailable');
    const registry = await response.json();
    const options = registry.models.map(({ id, name }) => new Option(name, id));
    model.replaceChildren(...options);
    model.value = registry.default;
    model.disabled = false;
    message.disabled = false;
    examples.forEach((example) => { example.disabled = false; });
    updateButton();
  } catch {
    statusText.textContent = 'The local server is unavailable. Restart it and reload this page.';
    model.replaceChildren(new Option('Models unavailable'));
  }
}

loadModels();
