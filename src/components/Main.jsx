
import react from "react";
import "./app.css";

export function Main() {
 

  return (
    <main>



      <section className="firstSection">
        <div className="leftSection fadeLeft">
          Hi, My name is <samp className="name">Ashish</samp>
          <div>And I am a passionate</div>
          <span>Web Developer</span>
        </div>

        <div className="rightSection fadeRight">
          <img src="/bg.png" alt="bg" />
        </div>
      </section>
    </main>
  );
}
