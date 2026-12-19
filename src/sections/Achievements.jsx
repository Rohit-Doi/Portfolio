import CertificateCarousel from "../components/CertificateCarousel";
import { assetUrl } from "../utils/assetUrl";

const achievements = [
  {
    id: 1,
    title: "Honourable Mention – Supervity AutoPilot Hackathon: Ahmedabad Edition",
    issuer: "Supervity · Team Sync2 · Building an AI Employee",
    image: assetUrl("assets/achievements/supervity.png"),
  },
  {
    id: 2,
    title: "HackIndia 2026 – Certificate of Participation",
    issuer: "C# Corner · India's Biggest Web3 & AI Hackathon · CBIT, 7–8 Aug 2026",
    image: assetUrl("assets/achievements/hackindia2026.png"),
  },
];

export default function Achievements() {
  return (
    <CertificateCarousel
      id="achievements"
      heading="Achievements"
      description="Hackathon recognitions and awards. Click the front card or a title to view full size."
      items={achievements}
    />
  );
}
