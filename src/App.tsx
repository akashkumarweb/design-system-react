import React from 'react';
import { Button } from './components/Button';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Design System - React Components</h1>

        <section>
          <h2>Button Variants</h2>
          <div className="button-group">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </section>

        <section>
          <h2>Button Sizes</h2>
          <div className="button-group">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <section>
          <h2>Button States</h2>
          <div className="button-group">
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>Disabled Secondary</Button>
          </div>
        </section>
      </header>
    </div>
  );
}

export default App;