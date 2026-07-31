/* global React, ReactDOM */

function App() {
  return (
    <>
      <window.Nav/>
      <main>
        <window.Hero/>
        <window.ClientsMarquee/>
        <window.Stats/>
        <window.Services/>
        <window.CaseStudies/>
        <window.Testimonial/>
        <window.FAQ/>
      </main>
      <window.Footer/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
