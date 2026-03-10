import React, { useEffect, useRef, useState } from 'react';
import abcjs from 'abcjs';
import { Play, Square } from 'lucide-react';

interface SheetMusicProps {
  abc: string;
  id: string;
  showAudio?: boolean;
  scale?: number;
  showScore?: boolean;
  onPlay?: () => void;
  onPlayEnded?: () => void;
}

export const SheetMusic: React.FC<SheetMusicProps> = ({ 
  abc, 
  id, 
  showAudio = true, 
  scale = 1.2, 
  showScore = true,
  onPlay,
  onPlayEnded
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const synthRef = useRef<abcjs.SynthObjectController | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      setIsReady(false);
      // If showScore is false, we still need to render it to get the visualObj for synth,
      // but we can hide the container.
      const visualObj = abcjs.renderAbc(containerRef.current, abc, {
        responsive: 'resize',
        paddingbottom: 0,
        paddingtop: 0,
        paddingleft: 0,
        paddingright: 0,
        scale: showAudio ? scale : 0.8,
      })[0];

      if (showAudio && abcjs.synth.supportsAudio()) {
        const midiBuffer = new abcjs.synth.CreateSynth();
        midiBuffer.init({
          visualObj,
          options: {
            onEnded: () => {
              setIsPlaying(false);
              if (onPlayEnded) onPlayEnded();
            }
          }
        }).then(() => {
          midiBuffer.prime().then(() => {
            synthRef.current = midiBuffer;
            setIsReady(true);
          });
        }).catch(err => {
          console.warn("Synth initialization failed", err);
        });
      }
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, [abc, showAudio, scale]);

  const togglePlay = async () => {
    if (!synthRef.current) return;

    if (isPlaying) {
      synthRef.current.stop();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (onPlay) onPlay();
      try {
        await synthRef.current.start();
      } catch (e) {
        console.error("Playback failed", e);
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className={`w-full flex flex-col ${showAudio ? 'gap-4' : 'gap-0'}`}>
      <div className={`w-full bg-white rounded-xl overflow-x-auto ${showAudio ? 'p-4 shadow-inner border border-stone-100' : 'p-1'} ${!showScore ? 'hidden' : ''}`}>
        <div id={id} ref={containerRef} className={showAudio ? "min-w-[200px]" : "min-w-[100px]"} />
      </div>
      {showAudio && (
        <button 
          onClick={togglePlay}
          disabled={!isReady}
          className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-bold transition-all ${
            !isReady ? 'bg-stone-100 text-stone-400 cursor-not-allowed' :
            isPlaying ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'
          }`}
        >
          {!isReady ? '載入音頻中...' : isPlaying ? <><Square className="w-4 h-4 fill-current" /> 停止播放</> : <><Play className="w-4 h-4 fill-current" /> 聆聽旋律</>}
        </button>
      )}
    </div>
  );
};
