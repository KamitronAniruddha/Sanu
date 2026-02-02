"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { triggerCelebration } from "./actions";
import { useTypingEffect } from "@/hooks/use-typing-effect";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Heart, Music, VolumeX } from "lucide-react";

const SUBTEXTS = [
  "My love, our future (and our WiFi) hangs in the balance 😌",
  "No pressure, but our destiny awaits your answer 👀",
  "My mother already calls you family. My father is just warming up… ⏳",
  "A 'Yes' unlocks a lifetime of cuddles and adventures.",
  "I promise to cherish every moment, even your reality TV commentary.",
];

const NO_BUTTON_TEXTS = [
  "Is that a 'no'? Or just playing hard to get? 😏",
  "My heart's still holding out for a 'yes'...",
  "This button seems to be broken... try the other one.",
  "Oops, wrong button!",
  "Are you absolutely sure?",
  "Error: 'No' is not responding.",
];

const SYSTEM_POPUPS = [
  "System Alert: The only correct path is 'YES'.",
  "Error 404: 'No' option not found in this universe.",
  "Pro Tip: The 'YES' button leads to a lifetime of happiness (and confetti).",
  "Just a reminder: my mom's biryani is part of the deal.",
];

const FloatingHearts: FC = () => {
  const [hearts, setHearts] = useState<Array<{ id: number; style: React.CSSProperties }>>([]);

  useEffect(() => {
    const createHeart = () => ({
      id: Math.random(),
      style: {
        left: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 5 + 5}s`,
        animationDelay: `${Math.random() * 5}s`,
        fontSize: `${Math.random() * 1.5 + 0.5}rem`,
      },
    });
    setHearts(Array.from({ length: 30 }, createHeart));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute bottom-[-5rem] animate-[float_linear_infinite] text-primary/30"
          style={heart.style}
          fill="currentColor"
        />
      ))}
    </div>
  );
};

const Celebration: FC<{ on: boolean }> = ({ on }) => {
  const [confetti, setConfetti] = useState<Array<{ id: number; style: React.CSSProperties; content: string }>>([]);

  useEffect(() => {
    if (!on) return;

    const colors = ["#f472b6", "#ec4899", "#d946ef", "#facc15", "#e879f9"];
    const emojis = ["🎉", "💖", "💍", "✨"];
    
    const createConfetto = () => ({
      id: Math.random(),
      content: Math.random() > 0.8 ? emojis[Math.floor(Math.random() * emojis.length)] : '',
      style: {
        left: `${Math.random() * 100}%`,
        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
        animationDuration: `${Math.random() * 3 + 2}s`,
        animationDelay: `${Math.random() * 2}s`,
        transform: `rotate(${Math.random() * 360}deg)`,
        width: `${Math.random() * 10 + 5}px`,
        height: `${Math.random() * 10 + 5}px`,
      },
    });

    setConfetti(Array.from({ length: 150 }, createConfetto));

    import('tone').then(Tone => {
      const synth = new Tone.Synth().toDestination();
      const now = Tone.now();
      const notes = ["C4", "E4", "G4", "C5", "G4", "E4", "C4"];
      notes.forEach((note, i) => {
          synth.triggerAttackRelease(note, "8n", now + i * 0.15);
      });
    });

  }, [on]);

  if (!on) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {confetti.map((c) => (
        <div key={c.id} className="absolute top-[-20px] animate-[float_ease-out_forwards] rounded-full" style={c.style}>
            {c.content}
        </div>
      ))}
    </div>
  );
};

const LoveLetter: FC = () => {
    const personalMessage = useTypingEffect(`My Dearest Sanu,\n\nSeeing these words means my heart's greatest wish has come true. You said yes!\n\nFrom the moment you came into my life, everything has been brighter and filled with more laughter. You turn ordinary days into extraordinary adventures. I've fallen in love with your radiant smile, your infectious laugh, and even your questionable taste in movies. Every little thing, like the way you snort when you laugh uncontrollably, has become a cherished part of my world.\n\nI truly cannot imagine a single day without you by my side. Let's start our forever, together.`);
    
    return (
        <div className="w-full max-w-4xl mx-auto p-4 md:p-8 animate-in fade-in duration-1000">
            <Card className="bg-background/80 backdrop-blur-sm shadow-2xl rounded-2xl overflow-hidden border-primary/20">
                <div className="p-6 md:p-10 text-center">
                    <h2 className="font-headline text-3xl md:text-5xl text-primary mb-4">You said Yes! 💍</h2>
                    <p className="whitespace-pre-wrap font-body text-left text-base md:text-lg leading-relaxed text-muted-foreground my-8">
                        {personalMessage}
                    </p>
                    
                    <Carousel className="w-full max-w-xl mx-auto my-10" opts={{loop: true}}>
                        <CarouselContent>
                            {PlaceHolderImages.map((image) => (
                                <CarouselItem key={image.id}>
                                    <div className="aspect-video relative rounded-lg overflow-hidden border-4 border-white/20 shadow-lg">
                                        <Image
                                            src={image.imageUrl}
                                            alt={image.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={image.imageHint}
                                        />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="text-primary-foreground bg-primary/80 hover:bg-primary" />
                        <CarouselNext className="text-primary-foreground bg-primary/80 hover:bg-primary" />
                    </Carousel>

                    <p className="font-headline text-2xl md:text-4xl text-primary mt-8 animate-pulse">
                        From this moment onwards… Sanu + Me = Forever ❤️
                    </p>
                </div>
            </Card>
        </div>
    )
}

const SystemPopup: FC<{ message: string | null }> = ({ message }) => {
    if (!message) return null;
    return (
        <div className="fixed bottom-4 right-4 z-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-secondary/90 backdrop-blur-sm shadow-lg border-primary/20">
                <div className="p-3 text-sm text-secondary-foreground">{message}</div>
            </Card>
        </div>
    );
};

export default function Home() {
  const [subtextIndex, setSubtextIndex] = useState(0);
  const [isYesClicked, setIsYesClicked] = useState(false);
  const [noButtonState, setNoButtonState] = useState({
    style: {},
    text: "NO 🙄",
    speed: 500,
  });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const musicPlayer = useRef<any>(null);

  useEffect(() => {
    const subtextInterval = setInterval(() => {
      setSubtextIndex((prev) => (prev + 1) % SUBTEXTS.length);
    }, 4000);
    return () => clearInterval(subtextInterval);
  }, []);

  useEffect(() => {
    if (isYesClicked) return;
    const popupInterval = setInterval(() => {
        setPopupMessage(SYSTEM_POPUPS[Math.floor(Math.random() * SYSTEM_POPUPS.length)]);
        setTimeout(() => setPopupMessage(null), 4000);
    }, 9000);
    return () => clearInterval(popupInterval);
  }, [isYesClicked])

  useEffect(() => {
    import('tone').then(Tone => {
        musicPlayer.current = new Tone.Player({
            url: "https://tonejs.github.io/audio/berklee/gong_1.mp3", // placeholder, we can't add assets
            loop: true,
            autostart: false,
            volume: -10,
        }).toDestination();
        const synth = new Tone.MembraneSynth().toDestination();
        const loop = new Tone.Loop(time => {
            synth.triggerAttackRelease("C1", "8n", time);
        }, "2n").start(0);
        Tone.Transport.bpm.value = 80;

        return () => {
            Tone.Transport.stop();
            Tone.Transport.cancel();
            musicPlayer.current?.dispose();
            loop.dispose();
            synth.dispose();
        }
    });
  }, []);

  const toggleMusic = useCallback(() => {
    import('tone').then(Tone => {
        if(isMuted) {
            Tone.Transport.start();
        } else {
            Tone.Transport.pause();
        }
        setIsMuted(prev => !prev);
    });
  }, [isMuted]);

  const handleYesClick = () => {
    setIsYesClicked(true);
    triggerCelebration();
     if(isMuted) toggleMusic();
  };

  const moveNoButton = useCallback(() => {
    if (!noButtonRef.current) return;
    navigator.vibrate?.(100);
    
    const newSpeed = Math.max(noButtonState.speed * 0.9, 150);
    const newText = NO_BUTTON_TEXTS[Math.floor(Math.random() * NO_BUTTON_TEXTS.length)];
    
    const buttonRect = noButtonRef.current.getBoundingClientRect();
    const newTop = Math.random() * (window.innerHeight - buttonRect.height - 20) + 10;
    const newLeft = Math.random() * (window.innerWidth - buttonRect.width - 20) + 10;

    setNoButtonState({
        speed: newSpeed,
        text: newText,
        style: {
            position: 'fixed',
            top: `${newTop}px`,
            left: `${newLeft}px`,
            transition: `all ${newSpeed}ms ease-out`,
        }
    });
  }, [noButtonState.speed]);

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full overflow-hidden bg-background font-body text-foreground p-4">
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-secondary/20 -z-10" />
      <FloatingHearts />
      <Celebration on={isYesClicked} />
      
      <button onClick={toggleMusic} className="fixed top-4 right-4 z-40 text-foreground/70 hover:text-foreground">
        {isMuted ? <VolumeX size={24}/> : <Music size={24}/>}
      </button>

      {isYesClicked ? (
        <LoveLetter />
      ) : (
        <div className="text-center z-10 flex flex-col items-center">
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl mb-4 animate-[pulse_4s_ease-in-out_infinite]">
                Sanu <Heart className="inline-block text-primary fill-current h-10 w-10 md:h-16 md:w-16 -mt-2 md:-mt-4" /> Will You Marry Me?
            </h1>

            <p className="font-body text-base md:text-xl text-muted-foreground min-h-[4rem] md:min-h-[2rem] max-w-md transition-opacity duration-500">
                {SUBTEXTS[subtextIndex]}
            </p>

            <div className="mt-12 flex gap-4 md:gap-8 items-center justify-center">
                <Button onClick={handleYesClick} size="lg" className="px-8 md:px-12 py-4 md:py-6 text-lg md:text-2xl animate-tada">
                    YES 😍
                </Button>
                <Button 
                    ref={noButtonRef}
                    variant="destructive" 
                    size="lg" 
                    className="px-8 md:px-10 py-4 md:py-6 text-lg md:text-xl"
                    style={noButtonState.style}
                    onMouseEnter={moveNoButton}
                    onTouchStart={moveNoButton}
                    onClick={moveNoButton}
                >
                    {noButtonState.text}
                </Button>
            </div>
        </div>
      )}
      <SystemPopup message={popupMessage} />
    </div>
  );
}
