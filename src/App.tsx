import "./App.css";
import Editor from "./components/Editor";
import Footer from "./components/Footer";
import Panel from "./components/Panel";

export default function App() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex min-h-0">
        <Panel />
        <div className="flex-1 min-w-0 min-h-0">
          <Editor />
        </div>
      </div>
      <Footer />
    </div>
  );
}