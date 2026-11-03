import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import scenes from './scenes.json';

const navy = '#12353d';
const teal = '#137a75';
const Scene: React.FC<{scene: typeof scenes[number]; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const words = scene.narration.split(' ');
  // Captions follow the actual voiced section, which leaves a short pause at the end.
  const chunks = scene.narration.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [scene.narration];
  const audioFrames = scene.seconds * fps - 9;
  let offset = 0;
  const caption = chunks.find((chunk, i) => {
    const start = offset;
    offset += chunk.trim().split(/\s+/).length / words.length * audioFrames;
    return frame >= start && (frame < offset || i === chunks.length - 1);
  })?.trim() ?? '';
  const alert = index === scenes.length - 1;
  return <AbsoluteFill style={{opacity: enter, transform: `translateY(${(1-enter)*25}px)`}}>
    <div style={{position: 'absolute', top: 220, left: 84, right: 84}}>
      <div style={{fontSize: 25, letterSpacing: 4, fontWeight: 700, color: alert ? '#a55132' : teal}}>{scene.label}</div>
      <h1 style={{fontSize: 91, lineHeight: 1.06, letterSpacing: -4, margin: '37px 0 28px', maxWidth: 900}}>{scene.title}</h1>
      <div style={{fontSize: 33, lineHeight: 1.4, color: '#536d72', maxWidth: 860}}>{scene.subtitle}</div>
    </div>
    <div style={{position: 'absolute', top: 650, left: 84, right: 84, height: 420, borderRadius: 40, background: alert ? '#fff0e7' : '#e0f1ee', overflow: 'hidden', border: `2px solid ${alert ? '#f2d2bd' : '#c9e4df'}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'absolute', width: 430, height: 430, borderRadius: '50%', border: '1px solid #ffffff', right: -130, top: -140}}/>
      <div style={{fontSize: 190, fontWeight: 600, lineHeight: 1.1, letterSpacing: -8, color: alert ? '#a55132' : teal}}>{scene.number}</div>
      <div style={{fontSize: 24, fontWeight: 700, letterSpacing: 3, marginTop: 18, color: alert ? '#a55132' : teal}}>{scene.unit}</div>
    </div>
    <div style={{position: 'absolute', top: 1124, left: 92, right: 84}}>
      {scene.items.map((item, i) => <div key={item} style={{display: 'flex', alignItems: 'flex-start', gap: 21, fontSize: 33, lineHeight: 1.35, marginBottom: 25, opacity: interpolate(frame, [5+i*3, 13+i*3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><span style={{color: alert ? '#a55132' : teal}}>•</span><span>{item}</span></div>)}
    </div>
    <div style={{position: 'absolute', left: 72, right: 72, bottom: 212, background: navy, color: '#fff', padding: '26px 32px', borderRadius: 24, fontSize: 32, lineHeight: 1.38, textAlign: 'center', minHeight: 112, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{caption}</div>
    <Audio src={staticFile(`audio/scene-${index+1}.wav`)}/>
  </AbsoluteFill>;
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  let from = 0;
  return <AbsoluteFill style={{background: '#f5f8f6', color: navy, fontFamily: 'DejaVu Sans, Arial, sans-serif'}}>
    <div style={{position: 'absolute', top: 87, left: 84, right: 84, display: 'flex', justifyContent: 'space-between', fontSize: 24, letterSpacing: 3, fontWeight: 700, color: teal}}><span>+ SAÚDE MATERNA</span><span>EXAMES EXPLICADOS</span></div>
    <div style={{position: 'absolute', top: 155, left: 84, right: 84, height: 2, background: '#d4e2dd'}}/>
    {scenes.map((scene, index) => {
      const start = from;
      from += scene.seconds*30;
      return <Sequence key={scene.label} from={start} durationInFrames={scene.seconds*30}><Scene scene={scene} index={index}/></Sequence>;
    })}
    <div style={{position: 'absolute', left: 84, right: 84, bottom: 130, fontSize: 23, color: '#536d72', textAlign: 'center'}}>Conteúdo educativo · Não substitui avaliação obstétrica</div>
    <div style={{position: 'absolute', bottom: 87, left: 84, right: 84, height: 5, background: '#d4e2dd', borderRadius: 3}}><div style={{height: '100%', width: `${frame/899*100}%`, background: teal}}/></div>
  </AbsoluteFill>;
};
