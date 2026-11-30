import React, { Children } from 'react';
import { motion } from 'framer-motion';
const techCategories = [
{
  title: 'Languages',
  skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'Kotlin', 'C#', 'C', 'C++', 'R', 'SQL', 'PL/pgSQL', 'Lua', 'x86-64 Assembly']
},
{
  title: 'Frontend',
  skills: ['React', 'React Native', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Recharts', 'Axios', 'ESLint']
},
{
  title: 'Backend',
  skills: ['FastAPI', 'Uvicorn', 'Pydantic', 'Spring Boot', 'Spring Security', 'Node.js', 'Express.js', 'Django', 'Django REST Framework']
},
{
  title: 'Databases & Caching',
  skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'PgBouncer', 'localStorage']
},
{
  title: 'Data & ORM',
  skills: ['SQLAlchemy', 'asyncpg', 'Alembic', 'Hibernate / JPA', 'Flyway', 'Mongoose']
},
{
  title: 'Messaging & Streaming',
  skills: ['Apache Kafka', 'aiokafka', 'Spring Kafka', 'Celery', 'Redis Streams']
},
{
  title: 'Security & Auth',
  skills: ['JWT', 'Argon2id', 'bcrypt', 'Passlib', 'BouncyCastle', 'Public-Key Cryptography']
},
{
  title: 'DevOps',
  skills: ['Docker', 'Docker Compose', 'GitHub Actions', 'Gradle', 'Git', 'CI/CD', 'Service Workers', 'PWA']
},
{
  title: 'Observability',
  skills: ['Prometheus', 'Grafana', 'Alertmanager', 'OpenTelemetry', 'Jaeger']
},
{
  title: 'Testing',
  skills: ['pytest', 'pytest-asyncio', 'httpx', 'Vitest', 'Playwright', 'Testing Library', 'Jest', 'JUnit 5', 'Testcontainers', 'fast-check', 'Property-Based Testing']
},
{
  title: 'Cloud & Hosting',
  skills: ['AWS', 'Vercel', 'Render', 'Cloudflare Pages', 'Heroku', 'DigitalOcean']
},
{
  title: 'Data & ML',
  skills: ['pandas', 'NumPy', 'scikit-learn', 'tidymodels', 'matplotlib', 'seaborn', 'Jupyter Notebook', 'R Markdown', 'TensorFlow', 'Keras', 'OpenCV', 'ONNX Runtime']
},
{
  title: 'ML Techniques',
  skills: ['Logistic Regression', 'Decision Trees', 'Random Forests', 'Bagging', 'Cost-Complexity Pruning', 'Cross-Validation', 'Hyperparameter Tuning', 'ROC-AUC', 'RMSE', 'Feature Importance']
},
{
  title: 'Embedded & IoT',
  skills: ['ESP32', 'FreeRTOS', 'Arduino', 'Arduino core for ESP32', 'Wokwi', 'GPIO', 'PWM', 'Interrupts', 'PIR Sensors', 'Ultrasonic Sensors', 'Relays', 'Piezo Buzzers', 'Finite State Machines', 'Non-Blocking Timing', 'Serial Debugging']
},
{
  title: 'Desktop & GUI',
  skills: ['PyQt6', 'Qt', 'WinForms', 'WebView2']
},
{
  title: 'Mobile & Media',
  skills: ['Android', 'Kotlin', 'FFmpeg', 'Media3', 'ExoPlayer', 'yt-dlp', 'Chaquopy']
},
{
  title: 'Web & Other Tools',
  skills: ['Web Speech API', 'SpeechRecognition', 'SpeechSynthesis', 'MCP Server', 'Kiro API', 'Graphviz', 'NASM', 'Makefile']
}];

export function Technologies() {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };
  return (
    <section
      id="technologies"
      className="py-24 md:py-32 bg-surface/30 border-y border-muted">
      
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mb-16">
          
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-accent text-sm">02.</span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
              Technologies
            </h2>
            <div className="h-[1px] flex-grow bg-muted ml-4 max-w-xs"></div>
          </div>
          <p className="text-muted-text text-lg max-w-2xl">
            Here's a comprehensive list of the technologies, frameworks, and
            tools I have experience working with to bring ideas to life.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {techCategories.map((category, idx) =>
          <motion.div key={idx} variants={itemVariants} className="space-y-6">
              <h3 className="font-mono text-text text-lg border-b border-muted pb-2 inline-block">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) =>
              <div
                key={skillIdx}
                className="px-4 py-2 bg-background border border-muted rounded-full font-mono text-sm text-muted-text hover:text-accent hover:border-accent/50 transition-colors duration-300 cursor-default">
                
                    {skill}
                  </div>
              )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}