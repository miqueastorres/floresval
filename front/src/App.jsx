import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { GiFlowerEmblem } from "react-icons/gi";
import "./App.css";

const pages = [
  {
    icon: <GiFlowerEmblem />,
    title: "Te Amito",
    text: "Val, un 24/01/2024 tome una de las decisiones más importantes de mi vida, esa noche estando un poco kaigue me acordé de vos, de esa chica random que Naza me habia dicho que le gusté y que le pasó mi IG, hasa ahora no entiendo como me respondiste a mi respuesta totalmente virga de tu nota, pero bueno... Desde ese dia en esa tarde donde pasamos horas y horas divagandonos de nuestras vidas como si fuera que nos conocieramos de toda la vida supe que era todo algo completamente diferente a lo que alguna vez me habia pasado (a pesar de que me cague y tuve que dejarte de hablar un tiempo, pero ignoremos esa parte) "
  },
  {
    icon: <FaHeart />,
    text: "Si algo nunca supe hacer es expresar escribiendo lo que siento porque me voy por las ramas, pero, para no dar mas vuelvas y ponerme a recordar las mil cosas que pasamos por estos 2 años conociendonos muy pero que muy a fondo te queria decir que sos una persona increible en todo sentido, no te haces idea de lo que estoy llorando escribiendo esto JAJAJAJA, me haces sentir cosas que no puedo ni llegar a explicar y que nunca habia llegado a experimentar con nadie, aun estando lejos siento como si me acompañaste en este ultimo año que estuvimos hablando, todos los dias. No se como juntar todo lo que tengo para decirte en 3 cartitas pequeñas que vas a ver antes de ver el regalo que te tengo preparado que espero que te guste y nada, quiero que sepas que cada una de las canciones que elegí que vas a ver enseguida, todas tienen algo muy especial que me hacen acordar a vos y a lo que siento por vos. "
  },
  {
    icon: <FaHeart />,
    text: "Y nada, creo que es todo lo que queria decirte, te amo muchisimo y sos lo mas lindo que tengo en mi vida, te prometo que te voy a cuidar siempre y que voy a hacer todo lo que este a mi alcance para que siempre te sientas feliz conmigo, porque vos tambien me haces sentir de esa manera, y nada, espero que te guste lo que te prepare y seguro que vamos a estar en llamada para cuando te mande todo y puedas verlo asi que dejo lo siguiente para decirte en ese momento, podes darle al boton que dice siguiente y te voy a ir explicando que es cada cosa que te prepare. Solo respondeme si guardaste el qr que te mande hace unos dias JAJAJAJAJJA,, ahora te va a servir, te amito"
  }
];

export default function App() {
  const [page, setPage] = useState(0);

  const next = () => page < pages.length - 1 && setPage(page + 1);
  const prev = () => page > 0 && setPage(page - 1);

  return (
    <div className="app">
      <Particles />

      <div className="book">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="card"
            initial={{ rotateY: 90, opacity: 0, scale: 0.9 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: -90, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => {
              if (info.offset.x < -60) next();
              if (info.offset.x > 60) prev();
            }}
          >
            <div className="card-border">
              <div className="card-glow" />
              <div className="icon">{pages[page].icon}</div>
              <h2>{pages[page].title}</h2>
              <p>{pages[page].text}</p>
              <span className="footer">Desliza para leer</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="controls">
          <button onClick={prev} disabled={page === 0}>
            <FaArrowLeft />
          </button>
          <span>{page + 1} / {pages.length}</span>
          <button onClick={next} disabled={page === pages.length - 1}>
            <FaArrowRight />
          </button>
        </div>

        {page === pages.length - 1 && (
          <a href="https://valregalo.vercel.app/" className="next-btn">
            Siguiente
          </a>
        )}
      </div>
    </div>
  );
}

/* 🌸 PARTÍCULAS */
function Particles() {
  const items = Array.from({ length: 30 });

  return (
    <div className="particles">
      {items.map((_, i) => (
        <motion.div
          key={i}
          className={`particle ${i % 3 === 0 ? "heart" : "flower"}`}
          initial={{
            y: "110vh",
            x: Math.random() * window.innerWidth,
            opacity: 0,
            scale: Math.random() * 0.6 + 0.4
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}
    </div>
  );
}
