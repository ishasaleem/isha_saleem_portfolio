import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Projects = () => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* =============================== */}
      {/* 💻 DEVELOPMENT PROJECTS */}
      {/* =============================== */}
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {/* InstaGuard */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{ backgroundImage: "url('/projects/3.PNG')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>InstaGuard</h3>
          <p>
            TypeScript-based online security platform for social media account safety detection and protection using machine learning.
          </p>
          <div className="project-tech">
            <span>TypeScript</span>
            <span>React</span>
          </div>
        </motion.div>

        {/* React To-Do List */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{ backgroundImage: "url('/projects/4.PNG')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>React To-Do List</h3>
          <p>
            Task management app built in React with localStorage integration for data persistence.
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>CSS</span>
          </div>
        </motion.div>

        {/* React Pokédex */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{ backgroundImage: "url('/projects/2.PNG')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>React Pokédex</h3>
          <p>
            A searchable Pokédex using PokéAPI with stats, filters, and responsive UI.
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>API</span>
            <span>CSS</span>
          </div>
        </motion.div>
      </motion.div>

      {/* =============================== */}
      {/* 🎨 GRAPHIC DESIGN SHOWCASE */}
      {/* =============================== */}
      <motion.h2
        className="design-heading"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        Graphic Design Showcase
      </motion.h2>

      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {/* urbLibaas Design */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{ backgroundImage: "url('/designs/urbLibaas.png')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>urbLibaas Campaign</h3>
          <p>
            Fashion branding post designed in Canva for online promotion. Focused on layout balance, typography, and visual storytelling.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Brand Design</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* My 2025 Vision Board */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{ backgroundImage: "url('/designs/vision-board.png')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>My 2025 Vision Board</h3>
          <p>
            A personalized digital vision board designed in Canva, reflecting goals, inspiration, and creative focus for 2025 — blending design and motivation.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Digital Art</span>
            <span>Vision Design</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* Sparkle and the Rainbow Forest */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{
              backgroundImage: "url('/designs/Green-and-Blue-Illustrative-Plant-a-Tree-Poster.png')",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>Sparkle and the Rainbow Forest</h3>
          <p>
            Illustrated children’s book cover designed in Canva — colorful, imaginative, and nature-inspired, promoting creativity and environmental awareness.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Illustration</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* SweetCrumbs Bakery Logo */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{
              backgroundImage: "url('/designs/Brown-Minimalist-Aesthetic-Bakery-Logo.png')",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>SweetCrumbs Bakery</h3>
          <p>
            A minimalist bakery logo design featuring a clean aesthetic and handcrafted feel, perfect for artisan bakeries and local cafes.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Logo Design</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* 30 Days of Instagram Content Ideas */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{
              backgroundImage: "url('/designs/Peach-and-Brown-Modern-Business-eBook-Document.png')",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>30 Days of Instagram Content Ideas</h3>
          <p>
            A clean and modern eBook layout designed to help creators and businesses grow their online presence with well-structured content strategy.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>eBook Design</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* InstaGuard Final Year Project Banner */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{
              backgroundImage: "url('/designs/InstaGuard-Final-Year-Project-Banner.png')",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>InstaGuard Final Year Project Banner</h3>
          <p>
            3x5 ft panaflex banner created for the final year project “Fake Profile Detection on Instagram.” Designed to visually represent the system’s AI-powered features and architecture.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Poster Design</span>
            <span>Academic Project</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>

        {/* Global Trend AdFront */}
        <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10 }}>
          <motion.div
            className="project-image"
            style={{
              backgroundImage: "url('/designs/Global-Trend-AdFront.png')",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>Global Trend AdFront</h3>
          <p>
            Modern promotional design themed around international digital trends — combining sleek typography, minimalist layout, and attention-grabbing visuals.
          </p>
          <div className="project-tech">
            <span>Canva</span>
            <span>Advertising Design</span>
          </div>
          <a href="YOUR_CANVA_LINK_HERE" target="_blank" rel="noopener noreferrer">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="open-canva-button">
              Open in Canva
            </motion.button>
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
