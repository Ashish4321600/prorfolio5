import React from "react";
import "./app.css";

export function Services() {
  return (
    <>
    <div className="maine2">
      <h2>Skills</h2>

      <div className="services-box">

        <div className="skill">
          <img src="/HTML.jpg" alt="HTML" />
          <div className="skill-text">
            <p>Basic tags</p>
            <p>Forms</p>
            <p>Semantic tags</p>
          </div>
        </div>

        <div className="skill">
          <img src="/css.png" alt="CSS" />
          <div className="skill-text">
            <p>Flexbox</p>
            <p>Grid</p>
            <p>Responsive</p>
          </div>
        </div>

        <div className="skill">
          <img src="/js.png" alt="JavaScript" />
          <div className="skill-text">
            <p>Variables</p>
            <p>Functions</p>
            <p>Events</p>
          </div>
        </div>

        <div className="skill">
          <img src="/react.png" alt="React" />
          <div className="skill-text">
            <p>Components</p>
            <p>Props</p>
            <p>Hooks</p>
          </div>
        </div>

        <div className="skill">
          <img src="/node js.png" alt="Node" />
          <div className="skill-text">
            <p>Server</p>
            <p>API</p>
            <p>Modules</p>
          </div>
        </div>

        <div className="skill">
          <img src="/mongodb.jpg" alt="MongoDB" />
          <div className="skill-text">
            <p>Collections</p>
            <p>CRUD</p>
            <p>Schema</p>
          </div>
        </div>

        <div className="skill">
          <img src="/tailwind.png" alt="Tailwind" />
          <div className="skill-text">
            <p>Utility classes</p>
            <p>Responsive</p>
            <p>Fast UI</p>
          </div>
        </div>

      </div>
      
    </div>
    </>
  );
}
