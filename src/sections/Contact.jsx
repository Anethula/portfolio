import { Component, lazy, Suspense } from "react";
import { Icon } from "../components/Icon";
import SocialLinks from "../components/SocialLinks";
import { email } from "../constants";

const Robot = lazy(() => import("../components/Robot"));

// Contact information stays available when WebGL or the model cannot load.
class ModelBoundary extends Component {
  state = { unavailable: false };
  static getDerivedStateFromError() { return { unavailable: true }; }
  render() { return this.state.unavailable ? null : this.props.children; }
}

export default function Contact() {
  return (
    <section className="entry contact">
      <h1>Get in touch</h1>
      <div className="panel contact-note">
        <p>Have a project in mind, a role to discuss, or a question about my work? I’d love to hear from you.</p>
        <a className="text-link" href={`mailto:${email}`}>{email} <Icon name="external" /></a>
        <SocialLinks />
        <ModelBoundary>
          <Suspense fallback={null}><Robot /></Suspense>
        </ModelBoundary>
        <footer>
          <a className="text-link" href="#home">Back home <Icon name="arrow" size={18} /></a>
          <span>© {new Date().getFullYear()} Arnav Nethula</span>
        </footer>
      </div>
    </section>
  );
}
