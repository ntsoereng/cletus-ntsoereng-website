import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function Invitation() {
  return (
    <section className="shell section-block invitation reveal">
      <h2>
        Have a project in mind<span className="dot">?</span>
      </h2>
      <Link className="button button-primary" href="/contact">
        Let’s talk <FiArrowUpRight aria-hidden />
      </Link>
    </section>
  );
}
