import Footer from "../components/Footer";
import Header from "../components/Header";

export function About() {
  return (
    <div>
      {}
      <Header />

      {}
      <section style={{ padding: "20px" }}>
        <h2>Men haqimda</h2>
        <p>
          Men dasturlashni o‘rganayotgan oddiy talabalardan biriman. React va
          C++ bilan ishlashni yaxshi ko‘raman.Ushbu sahifa "Mening shahrim" ya'ni "Shovot" tumani haqida ma'lumot berish uchun yaratilgan. Shovot tumanida ko‘plab tarixiy joylar va madaniy meroslar bor
        </p>

        <h3>Men bilan bog'lanish</h3>
        <ul>
          <li>Telegram: @username</li>
          <li>Email: example@example.com</li>
          <li>Phone: +998 90 123 45 67</li>
        </ul>
      </section>

      {}
      <Footer />
    </div>
  );
}
export default About;
