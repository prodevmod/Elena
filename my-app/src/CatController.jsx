import { useRef, useState } from 'react';

const SERVICE_UUID = '4fafc201-1fb5-459e-8fcc-c5c9c331914b';
const CONTROL_UUID = '4fafc202-1fb5-459e-8fcc-c5c9c331914b';
const CARD_UUID = '4fafc203-1fb5-459e-8fcc-c5c9c331914b';

const STATES = [
  ['IDLE', 'Idle'],
  ['SLEEPY', 'Sleepy'],
  ['LOVE', 'Love'],
  ['PET', 'Pet'],
  ['SURPRISE', 'Surprise'],
  ['CARD', 'Show card'],
];

export default function CatController() {
  const [status, setStatus] = useState('Bluetooth not connected');
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [cardPages, setCardPages] = useState([]);
  const [cardPage, setCardPage] = useState(0);
  const deviceRef = useRef(null);
  const controlRef = useRef(null);

  function onDisconnected() {
    setConnected(false);
    setStatus('Bluetooth disconnected');
    controlRef.current = null;
  }

  async function connectCat() {
    if (!navigator.bluetooth) {
      setStatus('Open this HTTPS page in Chrome on Android to use BLE');
      return;
    }

    setConnecting(true);
    setStatus('Choose Cat_1');
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ name: 'Cat_1' }],
        optionalServices: [SERVICE_UUID],
      });
      deviceRef.current = device;
      device.addEventListener('gattserverdisconnected', onDisconnected);

      const server = await device.gatt.connect();
      const service = await server.getPrimaryService(SERVICE_UUID);
      controlRef.current = await service.getCharacteristic(CONTROL_UUID);
      const cardCharacteristic = await service.getCharacteristic(CARD_UUID);
      const value = await cardCharacteristic.readValue();
      setCardPages(new TextDecoder().decode(value).split('===PAGE===').map((page) => page.trim()));
      setCardPage(0);
      setConnected(true);
      setStatus('Connected to Cat_1');
    } catch (error) {
      setStatus(error.name === 'NotFoundError' ? 'No cat selected' : 'Connection failed');
    } finally {
      setConnecting(false);
    }
  }

  async function sendState(command) {
    const characteristic = controlRef.current;
    if (!characteristic) return;

    try {
      const value = new TextEncoder().encode(command);
      if (characteristic.properties.writeWithoutResponse) {
        await characteristic.writeValueWithoutResponse(value);
      } else {
        await characteristic.writeValue(value);
      }
      setStatus(`Sent ${command.toLowerCase()}`);
    } catch {
      setStatus('Could not send command');
    }
  }

  function disconnectCat() {
    if (deviceRef.current?.gatt?.connected) deviceRef.current.gatt.disconnect();
    onDisconnected();
  }

  return (
    <section className="cat-controller" aria-labelledby="cat-controller-title">
      <div className="cat-controller-heading">
        <h2 id="cat-controller-title">Cat controller</h2>
        <output className="cat-controller-status" aria-live="polite">{status}</output>
      </div>
      <button className="cat-connect" type="button" onClick={connectCat} disabled={connecting || connected}>
        {connecting ? 'Connecting…' : connected ? 'Connected' : 'Connect over Bluetooth'}
      </button>
      <div className="cat-state-grid">
        {STATES.map(([command, label]) => (
          <button key={command} type="button" disabled={!connected} onClick={() => sendState(command)}>
            {label}
          </button>
        ))}
      </div>
      <div className="cat-card-heading">
        <span>A note for you</span>
        <span>{cardPages.length ? `${cardPage + 1} / ${cardPages.length}` : '2 pages'}</span>
      </div>
      <div className="cat-card-scroll" tabIndex="0" aria-label="Cat card page">
        {cardPages[cardPage] || 'Connect to read the card.'}
      </div>
      <div className="cat-card-pager">
        <button type="button" disabled={!connected || cardPage === 0} onClick={() => setCardPage((page) => Math.max(0, page - 1))}>
          Previous
        </button>
        <button type="button" disabled={!connected || cardPage >= cardPages.length - 1} onClick={() => setCardPage((page) => Math.min(cardPages.length - 1, page + 1))}>
          Next
        </button>
      </div>
      <button className="cat-disconnect" type="button" disabled={!connected} onClick={disconnectCat}>
        Disconnect
      </button>
    </section>
  );
}