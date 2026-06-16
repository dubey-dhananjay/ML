import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Terminology } from './components/Terminology';
import { MLTypes } from './components/MLTypes';
import { Workflow } from './components/Workflow';
import { Libraries } from './components/Libraries';
import { Algorithms } from './components/Algorithms';
import { Evaluation } from './components/Evaluation';
import { MiniProject } from './components/MiniProject';
import { Roadmap } from './components/Roadmap';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Terminology />
        <MLTypes />
        <Workflow />
        <Libraries />
        <Algorithms />
        <Evaluation />
        <MiniProject />
        <Roadmap />
      </main>
    </div>
  );
}

export default App;
