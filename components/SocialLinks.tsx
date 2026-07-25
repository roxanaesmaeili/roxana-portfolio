import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function SocialLinks() {
  return (
    <div className="mt-8 flex justify-center gap-6">
      <a
        href="https://github.com/roxanaesmaeili"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:scale-110 hover:text-blue-900"
        aria-label="GitHub"
      >
        <FaGithub size={28} />
      </a>

      <a
        href="https://www.linkedin.com/in/roxana-esmaeili-4b54a6214"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:scale-110 hover:text-blue-900"
        aria-label="LinkedIn"
      >
        <FaLinkedin size={28} />
      </a>

      <a
        href="mailto:roxana.esmaeili@gmail.com"
        className="transition hover:scale-110 hover:text-blue-900"
        aria-label="Email"
      >
        <MdEmail size={30} />
      </a>
    </div>
  );
}