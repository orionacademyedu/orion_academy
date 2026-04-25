function Hero() {
  return (
    <section className="hero" id="home">
      <div className="heroText">
        <p className="smallBadge">Admission Open 2026</p>
        <h2>
          Learn Better,<br />
          <span>Score Higher!</span>
        </h2>
        <p className="heroPara">
          Orion Academy provides concept-based teaching, personal attention,
          regular tests and doubt solving for School, Commerce and Science students.
        </p>

        <div className="heroButtons">
          <a href="#contact">Book Free Demo</a>
          <a href="#courses" className="outlineBtn">View Batches</a>
        </div>
      </div>

      <div className="heroCard">
        <h3>Pass Directly X and XII</h3>
        <p>VCR / Regular Batches Starting From April / June 2026</p>

        <div className="heroPoints">
          <span>Experienced Faculty</span>
          <span>Monthly Tests</span>
          <span>Doubt Solving</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
