import { motion } from "motion/react";
import Button from "./Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="notfound">
      <motion.h1
        className="notfound__code"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        404
      </motion.h1>
      <p className="notfound__text">This page wandered off the map.</p>
      <Button href="/" icon={<ArrowLeft size={18} />}>
        Back to home
      </Button>
    </main>
  );
}
