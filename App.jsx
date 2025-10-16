import React from 'react';
import Card from './components/Card';
import Header from './components/Header';
import Footer from './components/Footer';
import './app.css';

export default function App() {
  return (
    <div className="app-wrap">
      <Header />

      <main className="card-grid">
        <Card>
          <h2>Card One</h2>
          <p>This is a simple card with text inside.</p>
          <button className="btn">Action</button>
        </Card>

        <Card>
          <img src="https://picsum.photos/seed/picsum/400/200" alt="random" />
          <h3>Card With Image</h3>
          <p>Cards can hold images, headings, and any elements.</p>
        </Card>

        <Card>
          <h3>Form Inside Card</h3>
          <form onSubmit={(e) => e.preventDefault()} className="card-form">
            <label>
              Name<br />
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Message<br />
              <textarea placeholder="Say hi!" />
            </label>
            <button type="submit" className="btn">Send</button>
          </form>
        </Card>

        <Card>
          <h3>List Inside Card</h3>
          <ul>
            <li>First item</li>
            <li>Second item</li>
            <li>Third item</li>
          </ul>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
