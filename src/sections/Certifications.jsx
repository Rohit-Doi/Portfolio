import CertificateCarousel from "../components/CertificateCarousel";
import { assetUrl } from "../utils/assetUrl";

const certFiles = ["aws.png", "supervised.jpeg", "nlp.png", "cnn.jpeg", "prompt.png"];

const certifications = [
  {
    id: 1,
    file: certFiles[0],
    title: "AWS Academy Graduate – Generative AI Foundations",
    issuer: "Amazon Web Services (AWS)",
    link: null,
  },
  {
    id: 2,
    file: certFiles[1],
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Coursera",
    link: null,
  },
  {
    id: 3,
    file: certFiles[2],
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    link: null,
  },
  {
    id: 4,
    file: certFiles[3],
    title: "Convolutional Neural Networks",
    issuer: "Coursera · DeepLearning.AI",
    link: null,
  },
  {
    id: 5,
    file: certFiles[4],
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    link: null,
  },
].map((c) => ({
  ...c,
  image: assetUrl(`assets/certificates/${encodeURIComponent(c.file)}`),
}));

export default function Certifications() {
  return (
    <CertificateCarousel
      id="certifications"
      heading="Certifications"
      description="Credentials rotate automatically every few seconds. Click the front card or a title to view full size."
      items={certifications}
    />
  );
}
