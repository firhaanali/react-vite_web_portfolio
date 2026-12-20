import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => (
    <>
        <Navbar />
        <main>
            <Hero />
            <About />
            <Experience />
            <Education />
            <Skills />
            <Projects />
            <Contact />
        </main>
        <Footer />
    </>
);

export default App;
