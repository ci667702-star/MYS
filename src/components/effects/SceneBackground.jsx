import { AnimatePresence, motion } from 'framer-motion';
import { backgrounds, fallbackBackground } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import Waves from './Waves.jsx';
import LightRays from './LightRays.jsx';
import Caustics from './Caustics.jsx';
import ParticleCanvas from './ParticleCanvas.jsx';

const TINTS = {
  surface: '200,250,255',
  dusk: '255,225,230',
  deep: '150,235,240',
  abyss: '120,220,210',
};

/**
 * 배경 id 하나로 바탕색 + 이미지 + (켜 둔 경우) 바다 연출을 그립니다.
 * 배경 id 가 바뀌면 이전 배경 위로 새 배경이 서서히 겹쳐집니다.
 * 이미지가 비어 있으면 개발 중에만 구석에 필요한 파일 안내가 보입니다.
 *
 * @param {object} props
 * @param {string} props.id backgrounds.js 의 배경 id
 */
export default function SceneBackground({ id }) {
  const key = backgrounds[id] ? id : fallbackBackground;
  const bg = backgrounds[key] || {};
  const fx = bg.effects || {};
  const tone = fx.tone || 'surface';

  return (
    <div className="scene-bg">
      <AnimatePresence initial={false}>
        <motion.div
          key={key}
          className="scene-bg__layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.transition.backgroundFade, ease: 'easeInOut' }}
        >
          <div className="scene-bg__color" style={{ background: bg.color }} />
          <SafeImage
            src={bg.image}
            className="scene-bg__image"
            style={{ objectFit: bg.fit || 'cover' }}
            alt=""
            fallback={
              import.meta.env.DEV ? (
                <span className="scene-bg__missing">
                  backgrounds.js › {key} › image
                </span>
              ) : null
            }
          />
          {fx.caustics && <Caustics />}
          {fx.rays && <LightRays />}
          {(fx.bubbles > 0 || fx.dust > 0) && <ParticleCanvas bubbles={fx.bubbles || 0} dust={fx.dust || 0} tint={TINTS[tone]} />}
          {fx.waves && <Waves tone={tone} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
