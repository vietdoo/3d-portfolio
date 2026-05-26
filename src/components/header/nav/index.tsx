import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./style.module.scss";
import { height } from "../anim";
import Body from "./body/body";
import Footer from "./footer/footer";
import Image from "./image/image";

import { links } from "@/components/header/config";
import { cn } from "@/lib/utils";

interface IndexProps {
  setIsActive: (isActive: boolean) => void;
}

interface SelectedLinkState {
  isActive: boolean;
  index: number;
}

const Index: React.FC<IndexProps> = ({ setIsActive }) => {
  const [selectedLink, setSelectedLink] = useState<SelectedLinkState>({
    isActive: false,
    index: 0,
  });
  const [spotlight, setSpotlight] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const target = (e.currentTarget || e.target) as HTMLElement | Window;
      const docEl = document.documentElement;
      const body = document.body;
      const scrollLeft = (target instanceof Window ? window.pageXOffset : 0) || docEl.scrollLeft || body.scrollLeft;
      const scrollTop = (target instanceof Window ? window.pageYOffset : 0) || docEl.scrollTop || body.scrollTop;
      const x = ((e.clientX + scrollLeft) / window.innerWidth) * 100;
      const y = ((e.clientY + scrollTop) / window.innerHeight) * 100;
      setSpotlight({ x, y });
      document.documentElement.style.setProperty("--spot-x", `${x}%`);
      document.documentElement.style.setProperty("--spot-y", `${y}%`);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <motion.div
      variants={height}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.nav}
    >
      <div
        className={cn(styles.wrapper, 'flex justify-end sm:justify-start')}
        style={{
          // expose CSS vars as fallback for SSR
          // @ts-ignore
          "--spot-x": `${spotlight.x}%`,
          // @ts-ignore
          "--spot-y": `${spotlight.y}%`,
        }}
      >
        <div className={styles.container}>
          <Body
            links={links}
            selectedLink={selectedLink}
            setSelectedLink={setSelectedLink}
            setIsActive={setIsActive}
          />
          {/* <Footer /> */}
        </div>
        <Image
          src={links[selectedLink.index].thumbnail}
          isActive={selectedLink.isActive}
        />
        {/* <p>{links[selectedLink.index].thumbnail}</p> */}
      </div>
    </motion.div>
  );
};

export default Index;
