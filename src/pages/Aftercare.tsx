import { motion } from "framer-motion";
import { AFTERCARE_STEPS, AFTERCARE_TIPS } from "@/data/aftercare";

const steps = AFTERCARE_STEPS;
const tips = AFTERCARE_TIPS;

const Aftercare = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-heading mb-16"
        >
          Tattoo Aftercare
        </motion.h1>

        <div className="space-y-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex gap-6"
            >
              <span className="text-3xl font-serif text-muted-foreground/30 shrink-0">{index + 1}</span>
              <p className="text-muted-foreground leading-relaxed pt-1">{step}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border rounded-sm p-8"
        >
          <h2 className="text-xl font-serif mb-6">Important Tips</h2>
          <ul className="space-y-4">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground/30 shrink-0 mt-2" />
                <p className="text-muted-foreground text-sm leading-relaxed">{tip}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-muted-foreground text-sm text-center mt-12"
        >
          Aftercare may vary depending on the artist. Please email the shop at{" "}
          <a href="mailto:unitytattoo@gmail.com" className="text-foreground hover:underline">
            unitytattoo@gmail.com
          </a>{" "}
          if you have any questions.
        </motion.p>
      </div>
    </section>
  );
};

export default Aftercare;
