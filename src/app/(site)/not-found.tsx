import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <main id="main" className="shell inside-page missing-page">
      <p className="eyebrow">Error 404</p>
      <h1>
        Page not found<span className="dot">.</span>
      </h1>
      <p className="lead">This page may have moved or the link may be out of date.</p>
      <div className="about-actions">
        <Link href="/" className="button button-primary">
          <FiArrowLeft aria-hidden /> Back home
        </Link>
        <Link href="/projects" className="text-link">
          View projects <FiArrowUpRight aria-hidden />
        </Link>
      </div>
    </main>
  );
}
