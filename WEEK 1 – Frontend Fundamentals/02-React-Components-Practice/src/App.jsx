import { useState } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";
import Footer from "./components/Footer";

// Navigation data passed as props to Header and Footer
const NAV_LINKS = [
  { label: "Cards", href: "#cards" },
  { label: "Buttons", href: "#buttons" },
  { label: "Form", href: "#form" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", url: "https://github.com/yourusername" },
  { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
  { label: "Twitter / X", url: "https://x.com/yourusername" },
];

// Array of card items rendered dynamically with .map()
const INITIAL_CARDS = [
  {
    id: 1,
    title: "Reusable Components",
    description:
      "Break your user interface into small, independent pieces that can be reused across pages.",
    image: "https://placehold.co/600x360/2563eb/ffffff?text=Components",
  },
  {
    id: 2,
    title: "Passing Props",
    description:
      "Pass custom titles, descriptions, images, and event handlers from parent to child components.",
    image: "https://placehold.co/600x360/16a34a/ffffff?text=Props",
  },
  {
    id: 3,
    title: "React State (useState)",
    description:
      "Track user interactions like clicks and form inputs so the UI updates automatically.",
    image: "https://placehold.co/600x360/7c3aed/ffffff?text=State",
  },
];

function App() {
  // State for interactive button counter demo
  const [clickCount, setClickCount] = useState(0);
  const [lastAction, setLastAction] = useState("No button clicked yet.");

  // State to toggle an extra card dynamically
  const [showExtraCard, setShowExtraCard] = useState(false);

  // State to store valid submissions from the Form component
  const [submissions, setSubmissions] = useState([]);

  // Build visible cards list based on state
  const visibleCards = showExtraCard
    ? [
        ...INITIAL_CARDS,
        {
          id: 4,
          title: "Dynamic Rendering",
          description:
            "This card was added dynamically using React state and conditional array rendering.",
          image: "https://placehold.co/600x360/dc2626/ffffff?text=Dynamic+Card",
        },
      ]
    : INITIAL_CARDS;

  const handleButtonDemo = (actionLabel, delta) => {
    setClickCount((prev) => prev + delta);
    setLastAction(actionLabel);
  };

  const handleNewSubmission = (entry) => {
    setSubmissions((prev) => [entry, ...prev]);
  };

  return (
    <div id="top" className="app-shell">
      <Header title="React Practice" links={NAV_LINKS} />

      <main className="container main-content">
        {/* Intro Banner */}
        <section className="intro-section">
          <h1>React Components Practice</h1>
          <p>
            A beginner-friendly playground demonstrating reusable components,
            props, dynamic list rendering with <code>.map()</code>, and state
            updates with <code>useState</code>.
          </p>
        </section>

        {/* 1. Reusable Card Section */}
        <section id="cards" className="demo-section">
          <div className="section-top">
            <div>
              <h2>1. Reusable Cards</h2>
              <p className="muted">
                Rendered dynamically from an array using <code>.map()</code>.
              </p>
            </div>
            <Button
              text={showExtraCard ? "Hide Extra Card" : "Show Extra Card"}
              color="purple"
              variant="outline"
              onClick={() => setShowExtraCard((prev) => !prev)}
            />
          </div>

          <div className="cards-grid">
            {visibleCards.map((card) => (
              <Card
                key={card.id}
                title={card.title}
                description={card.description}
                image={card.image}
              />
            ))}
          </div>
        </section>

        {/* 2. Interactive Buttons Section */}
        <section id="buttons" className="demo-section">
          <h2>2. Interactive Buttons &amp; Variants</h2>
          <p className="muted">
            Each button receives <code>text</code>, <code>color</code>,{" "}
            <code>variant</code>, and an <code>onClick</code> handler via props.
          </p>

          <div className="button-showcase">
            <Button
              text="Primary Solid (+1)"
              color="blue"
              variant="solid"
              onClick={() => handleButtonDemo("Clicked Primary Solid (+1)", 1)}
            />
            <Button
              text="Success Soft (+5)"
              color="green"
              variant="soft"
              onClick={() => handleButtonDemo("Clicked Success Soft (+5)", 5)}
            />
            <Button
              text="Danger Outline (-1)"
              color="red"
              variant="outline"
              onClick={() => handleButtonDemo("Clicked Danger Outline (-1)", -1)}
            />
            <Button
              text="Reset Counter"
              color="dark"
              variant="outline"
              onClick={() => {
                setClickCount(0);
                setLastAction("Counter reset to 0.");
              }}
            />
          </div>

          <div className="counter-box">
            <p>
              <strong>Counter Value:</strong> {clickCount}
            </p>
            <p className="muted">
              <strong>Last Action:</strong> {lastAction}
            </p>
          </div>
        </section>

        {/* 3. Controlled Form Section */}
        <section id="form" className="demo-section">
          <h2>3. Validated Form Component</h2>
          <p className="muted">
            Inputs are controlled with <code>useState</code> and validated on
            submit.
          </p>

          <div className="form-layout">
            <Form onFormSubmit={handleNewSubmission} />

            <div className="submissions-box">
              <h3>Recent Submissions ({submissions.length})</h3>
              {submissions.length === 0 ? (
                <p className="muted">
                  Submit the form to see entries appear here dynamically.
                </p>
              ) : (
                <ul className="submissions-list">
                  {submissions.map((item, index) => (
                    <li key={`${item.email}-${index}`}>
                      <strong>{item.name}</strong> — {item.email}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer
        brandName="React Practice"
        navLinks={NAV_LINKS}
        socialLinks={SOCIAL_LINKS}
      />
    </div>
  );
}

export default App;
